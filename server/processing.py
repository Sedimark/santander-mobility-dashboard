import json
from datetime import datetime
from misc import format_time, unformat_time, format_bicycle_usage, format_hourly_usage, format_weekly_usage, format_routes_to_heatmap
import broker_connector_requests as CB

localStorage = dict()

def parse_iso_format(date_string):
    # Elimina la "Z" al final e interpreta la fecha como UTC
    if date_string.endswith('Z'):
        date_string = date_string[:-1]
        return datetime.strptime(date_string, "%Y-%m-%dT%H:%M:%S")
    else:
        return datetime.fromisoformat(date_string)

# Stations (BikeHireDockingStation) data processing
def process_stations_data(date, days):
    try:
        usage_list = process_stations_usage(date, days)
        names_list = CB.get_stations_name_and_location()
        
        # Drop entries where station is not in usage list
        for station in names_list:
            if not any(usage['station'] == station['id'] for usage in usage_list):
                names_list.remove(station)

        # Store stations name in dictionary with station id as key
        rows = [{
            'name': station['stationName'],
            'location': station['location']['coordinates'],
            'bicycles': next(usage['bicycles'] for usage in usage_list if usage['station'] == station['id']),
            'waiting': next(usage['waiting'] for usage in usage_list if usage['station'] == station['id'])
        } for station in names_list]
        
        localStorage['list_and_map_of_stations'] = json.dumps(rows)

    except Exception as error:
        localStorage['list_and_map_of_stations'] = "[]"
        print("Error:", error)

def process_stations_usage(date, days):
    try:
        result = CB.get_stations_temporal_availablebikenumber(date)

        data_list = []
        for station in result:
            station['availableBikeNumber'].reverse()

            bicycles = 0
            previous_number = station['availableBikeNumber'][0]['value']
            
            waiting = 0
            previous_date = None

            if previous_number == 0:
                previous_date = parse_iso_format(station['availableBikeNumber'][0]['observedAt'])

            for availableBikeNumber in station['availableBikeNumber'][1:]:
                bicycles += abs(previous_number - availableBikeNumber['value'])
                previous_number = availableBikeNumber['value']

                if availableBikeNumber['value'] == 0 and not previous_date:
                    previous_date = parse_iso_format(availableBikeNumber['observedAt'])
                elif availableBikeNumber['value'] > 0 and previous_date:
                    waiting += abs((previous_date - parse_iso_format(availableBikeNumber['observedAt'])).total_seconds())
                    previous_date = None

            data_list.append({
                'station': station['id'],
                'bicycles': round(bicycles / days),
                'waiting': format_time(waiting / days, False)
            })
            
        return data_list

    except Exception as error:
        print(error)

# Bicycles (Vehicle) data processing
def process_bikes_data(date, days):
    try:
        
        # --- Using the context broker ---
        result = CB.get_bicycles_temporal_status_and_location(date)
        
        # --- Using the connector ---
        
        # OPTIONAL previous requests
        # Get counter_party_address and contract_agreement_id from the marketplace frontend or connector API
        # management_url is your connector's - this should be known to you!
        # transfer_id = start_transfer_sedimark_connector(management_url, counter_party_address, contract_agreement_id)
        # public_url, token = get_token_from_sedimark_connector(management_url, transfer_id)
        
        # MANDATORY request
        # Get parameters from the marketplace frontend, connector API or use previous requests
        # result = CB.get_bicycles_from_sedimark_connector(public_url, token)
        


        total_trips = 0
        total_time = 0
        route_list = []
        hourly_list = [0] * 24
        weekly_list = [0] * 7
        time_list = []
        
        for bike in result:
            processed_routes = []
            
            # Merge status and location data
            if "serviceStatus" not in bike or "location" not in bike: continue
            
            for status in bike['serviceStatus']:
                processed_routes.append({
                    'property': 'serviceStatus',
                    'value': status['value'],
                    'observedAt': status['observedAt']
                })

            for location in bike['location']:
                processed_routes.append({
                    'property': 'location',
                    'value': location['value'],
                    'observedAt': location['observedAt']
                })

            processed_routes.sort(key=lambda x: parse_iso_format(x['observedAt']))

            bike_time = 0
            last_timestamp = None
            last_location = None
            onRoute = False
            routeFinished = False

            for snapshot in processed_routes:
                
                # Location
                if snapshot['property'] == 'location':
                    if routeFinished and last_location:
                        routeFinished = False
                        if (snapshot['value']['coordinates'][0] != 0 and last_location[0] != 0 and 
                            snapshot['value']['coordinates'][1] != 0 and last_location[1] != 0):
                            route_list.append({
                                'from': last_location,
                                'to': snapshot['value']['coordinates']
                            })
                    last_location = snapshot['value']['coordinates']

                # Status
                elif snapshot['value'] == 'onRoute' and not onRoute:
                    onRoute = True
                    last_timestamp = parse_iso_format(snapshot['observedAt'])
                elif snapshot['value'] == 'parked' and onRoute:
                    onRoute = False
                    routeFinished = True
                    total_trips += 1
                    if ((parse_iso_format(snapshot['observedAt']) - last_timestamp).total_seconds() > 20000):
                        continue
                    bike_time += (parse_iso_format(snapshot['observedAt']) - last_timestamp).total_seconds()
                    hourly_list[last_timestamp.hour] += 1
                    weekly_list[last_timestamp.weekday()] += 1
                    
                elif snapshot['value'] not in ['onRoute', 'parked']:
                    onRoute = False

            total_time += bike_time
            bike_time /= days

            time_list.append({
                'bike': bike['id'],
                'time_seconds': bike_time,
                'time_string': format_time(bike_time, False)
            })

        total_time /= total_trips
        total_time = format_time(total_time, True)

        formatted_data = format_bicycle_usage(time_list)
        formatted_hourly = format_hourly_usage(hourly_list, days)
        formatted_weekly = format_weekly_usage(weekly_list, days)
        
        with open('output_routes_complete.json', 'r') as f:
            route_list_file = json.load(f)
        formatted_routes = format_routes_to_heatmap(route_list_file)

        # Store data in local storage
        localStorage['average_trip_time'] = json.dumps(total_time)
        localStorage['chart_mean_time_usage'] = json.dumps(formatted_data)
        localStorage['chart_hourly_time_usage'] = json.dumps(formatted_hourly)
        localStorage['chart_weekly_time_usage'] = json.dumps(formatted_weekly)
        localStorage['routes'] = json.dumps(formatted_routes)
        
        import os
        PROGRAM_PATH = os.path.dirname(os.path.realpath(__file__))
        with open(PROGRAM_PATH + '/localStorage.json', 'w') as f:
            json.dump(localStorage, f)

    except Exception as error:
        print(error)

# Stations (BikeHireDockingStation) incremental data processing
def process_stations_data_incremental(date, days):
    # The average number of bicycles per station and the average waiting time are stored
    # We calculate these values for the last day and merge them with the previous values
    # The weight of the new data is 1/(days+1) and the weight of the old data is days/(days+1) with days being the number of days that were stored before
    
    try:
        usage_list = process_stations_usage(date, days)
        names_list = CB.get_stations_name_and_location()
        
        # Drop entries where station is not in usage list
        for station in names_list:
            if not any(usage['station'] == station['id'] for usage in usage_list):
                names_list.remove(station)

        # Store stations name in dictionary with station id as key
        new_rows = [{
            'name': station['stationName'],
            'location': station['location']['coordinates'],
            'bicycles': next(usage['bicycles'] for usage in usage_list if usage['station'] == station['id']),
            'waiting': next(usage['waiting'] for usage in usage_list if usage['station'] == station['id'])
        } for station in names_list]
        
        old_rows = json.loads(localStorage['list_and_map_of_stations_incremental'])
        
        # Merge new data with old data giving the proper weight to each
        rows = []
        for new_row in new_rows:
            old_row = next((row for row in old_rows if row['name'] == new_row['name']), None)
            if old_row:
                row = {
                    'name': new_row['name'],
                    'location': new_row['location'],
                    'bicycles': round(new_row['bicycles'] * (1/(days+1)) + old_row['bicycles'] * (days/(days+1))),
                    'waiting': format_time((unformat_time(new_row['waiting']) * (1/(days+1)) + unformat_time(old_row['waiting']) * (days/(days+1))), False)
                }
            else:
                row = new_row
                
            rows.append(row)
            
        localStorage['list_and_map_of_stations_incremental'] = json.dumps(rows)

    except Exception as error:
        print(error)
        
# Bicycles (Vehicle) incremental data processing
def process_bikes_data_incremental(date, days):
    # Things that are stored: average trip time, total time per bike, hourly usage and weekly usage
    # We calculate these values for the last day and merge them with the previous values
    # The weight of the new data is 1/(days+1) and the weight of the old data is days/(days+1) with days being the number of days that were stored before
    # In some cases the totals are stored instead of the average, so the merge is just a sum and a division by the number of days
    
    try:
        result = CB.get_bicycles_temporal_status_and_location(date)

        total_trips = 0
        total_time = 0
        route_list = []
        hourly_list = [0] * 24
        weekly_list = [0] * 7

        time_list = []
        for bike in result:
            processed_routes = []
            
            # Merge status and location data
            if "serviceStatus" not in bike or "location" not in bike: continue
            
            for status in bike['serviceStatus']:
                processed_routes.append({
                    'property': 'serviceStatus',
                    'value': status['value'],
                    'observedAt': status['observedAt']
                })

            for location in bike['location']:
                processed_routes.append({
                    'property': 'location',
                    'value': location['value'],
                    'observedAt': location['observedAt']
                })

            processed_routes.sort(key=lambda x: parse_iso_format(x['observedAt']))

            bike_time = 0
            last_timestamp = None
            last_location = None
            onRoute = False
            routeFinished = False

            for snapshot in processed_routes:
                
                # Location
                if snapshot['property'] == 'location':
                    if routeFinished and last_location:
                        routeFinished = False
                        if (snapshot['value']['coordinates'][0] != 0 and last_location[0] != 0 and 
                            snapshot['value']['coordinates'][1] != 0 and last_location[1] != 0):
                            route_list.append({
                                'from': last_location,
                                'to': snapshot['value']['coordinates']
                            })
                    last_location = snapshot['value']['coordinates']

                # Status
                elif snapshot['value'] == 'onRoute' and not onRoute:
                    onRoute = True
                    last_timestamp = parse_iso_format(snapshot['observedAt'])
                elif snapshot['value'] == 'parked' and onRoute:
                    onRoute = False
                    routeFinished = True
                    bike_time += (parse_iso_format(snapshot['observedAt']) - last_timestamp).total_seconds()
                    hourly_list[last_timestamp.hour] += 1
                    weekly_list[last_timestamp.weekday()] += 1
                    total_trips += 1
                elif snapshot['value'] not in ['onRoute', 'parked']:
                    onRoute = False

            total_time += bike_time

            time_list.append({
                'bike': bike['id'],
                'time_total': bike_time
            })

        # Merge total time data
        total_time /= total_trips
        total_time_old = json.loads(localStorage['average_trip_time_incremental'])
        total_time_new = format_time((total_time * (1/(days+1)) + unformat_time(total_time_old, True) * (days/(days+1))), True)

        # Merge per-bike time data
        time_list_old = json.loads(localStorage['chart_mean_time_usage_raw'])
        time_list_new = []
        for bike in time_list:
            inc_time = bike['time_total'] + next(bike_old['time_total'] for bike_old in time_list_old if bike_old['bike'] == bike['bike'])
            time_list_new.append({
                'bike': bike['bike'],
                'time_total': inc_time,
                'time_seconds': inc_time / (days+1)
            })
            
        localStorage['chart_mean_time_usage_raw'] = json.dumps(time_list_new)
        formatted_data = format_bicycle_usage(time_list_new)
        
        # Merge hourly and weekly data
        hourly_list_old = json.loads(localStorage['chart_hourly_time_usage_raw'])
        hourly_list_new = [new + old for new, old in zip(hourly_list, hourly_list_old)]
        localStorage['chart_hourly_time_usage_raw'] = json.dumps(hourly_list_new)
        formatted_hourly = format_hourly_usage(hourly_list_new, days+1)
        weekly_list_old = json.loads(localStorage['chart_weekly_time_usage_raw'])
        weekly_list_new = [new + old for new, old in zip(weekly_list, weekly_list_old)]
        localStorage['chart_weekly_time_usage_raw'] = json.dumps(weekly_list_new)
        formatted_weekly = format_weekly_usage(weekly_list_new, days+1)
        
        #! formatted_routes = format_routes_to_heatmap(route_list)

        # Store data in local storage
        localStorage['average_trip_time_incremental'] = json.dumps(total_time_new)
        localStorage['chart_mean_time_usage_incremental'] = json.dumps(formatted_data)
        localStorage['chart_hourly_time_usage_incremental'] = json.dumps(formatted_hourly)
        localStorage['chart_weekly_time_usage_incremental'] = json.dumps(formatted_weekly)
        #! localStorage['routes_incremental'] = json.dumps(formatted_routes)

    except Exception as error:
        print(error)