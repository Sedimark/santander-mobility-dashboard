import requests, json
#from datetime import datetime, timedelta

#-------------- NGSI-LD broker requests --------------#

base_url = "http://context-broker.tlmat.sedimark.eu:9090/ngsi-ld/v1"

def set_request_options(method, context_url):
    headers = {
        "Link": f'<{context_url}>; rel="http://www.w3.org/ns/json-ld#context"; type="application/ld+json"',
        "Accept": "application/ld+json"
    }
    
    request_options = {
        "method": method,
        "headers": headers,
        "allow_redirects": True
    }

    return request_options

def get_stations_name_and_location():
    request_options = set_request_options("GET", "https://raw.githubusercontent.com/smart-data-models/dataModel.Transportation/master/context.jsonld")
    url = base_url+"/entities/?type=BikeHireDockingStation&attrs=stationName,location&options=keyValues&limit=500"
    try:
        response = requests.get(url, headers=request_options["headers"])
        response.raise_for_status()
        result = response.json()
        return result
    except Exception as error:
        print(error)

def get_stations_temporal_availablebikenumber(date):
    # request_options = set_request_options("GET", "https://raw.githubusercontent.com/smart-data-models/dataModel.Transportation/master/context.jsonld")
    # dateEnd = (datetime.fromisoformat(date[0:10]) + timedelta(days=15)).isoformat(timespec="seconds") + 'Z'
    # url = f"{base_url}/temporal/entities/?type=BikeHireDockingStation&timerel=between&timeAt={date}&endTimeAt={dateEnd}&attrs=availableBikeNumber&limit=500&lastN=9000"
    # #url = f"{base_url}/temporal/entities/?type=BikeHireDockingStation&timerel=after&timeAt={date}&attrs=availableBikeNumber&limit=500&lastN=9000"
    # try:
    #     response = requests.get(url, headers=request_options["headers"])
    #     response.raise_for_status()
    #     result = response.json()
    #     with open('logs/availablebikenumber.json', 'r') as f:
    #         availablebikenumber = json.load(f)
    #         id_list = [dock['id'] for dock in availablebikenumber]
            
    #     for dock in result:
    #         dock_id = dock['id']
    #         if dock_id in id_list:
    #             index = id_list.index(dock_id)
    #             availablebikenumber[index]['availableBikeNumber'].extend(dock['availableBikeNumber'])
    #         else:
    #             availablebikenumber.append(dock)
                    
    #     with open('logs/availablebikenumber.json', 'w') as f:
    #         json.dump(availablebikenumber, f)
            
    #     return []
    #     return result
    # except Exception as error:
    #     print(error)

    try:
        with open('logs/availablebikenumber.json', 'r') as f:
            availablebikenumber = json.load(f)
        return availablebikenumber
    except Exception as error:
        print(error)

def get_bicycles_temporal_status_and_location(date):
    # request_options = set_request_options("GET", "https://raw.githubusercontent.com/smart-data-models/dataModel.Transportation/master/context.jsonld")
    # dateEnd = (datetime.fromisoformat(date[0:10]) + timedelta(days=15)).isoformat(timespec="seconds") + 'Z'
    # url = f"{base_url}/temporal/entities/?type=Vehicle&timerel=between&timeAt={date}&endTimeAt={dateEnd}&attrs=serviceStatus,location&limit=500&lastN=9000"
    # #url = f"{base_url}/temporal/entities/?type=Vehicle&timerel=after&timeAt={date}&attrs=serviceStatus,location&limit=500&lastN=9000"
    # try:
    #     response = requests.get(url, headers=request_options["headers"])
    #     response.raise_for_status()
    #     result = response.json()
    #     with open('logs/status_and_location.json', 'r') as f:
    #         status_and_location = json.load(f)
    #         id_list = [bike['id'] for bike in status_and_location]
            
    #     for bike in result:
    #         bike_id = bike['id']
    #         if bike_id in id_list:
    #             index = id_list.index(bike_id)
    #             status_and_location[index]['serviceStatus'].extend(bike['serviceStatus'])
    #             status_and_location[index]['location'].extend(bike['location'])
    #         else:
    #             status_and_location.append(bike)
                
    #     with open('logs/status_and_location.json', 'w') as f:
    #         status_and_location.extend(result)
    #         json.dump(status_and_location, f)
    #     return []
    #     return result
    # except Exception as error:
    #     print(error)

    try:
        with open('logs/status_and_location.json', 'r') as f:
            status_and_location = json.load(f)
        return status_and_location
    except Exception as error:
        print(error)
        
#-------------- SEDIMARK connector requests --------------#

def get_bicycles_from_sedimark_connector(public_url, token):
    headers = {
        "Authorization": token
    }
    try:
        response = requests.get(public_url, headers=headers)
        response.raise_for_status()
        return response.json()
    except Exception as error:
        print(error)
        
def get_token_from_sedimark_connector(management_url, transfer_id):
    url = f"{management_url}/api/management/v3/edrs/{transfer_id}/dataaddress"
    try:
        response = requests.get(url)
        response.raise_for_status()
        data = response.json()
        public_url = data.get("endpoint")
        token = data.get("authorization")
        return public_url, token
    except Exception as error:
        print(error)
        return None

def start_transfer_sedimark_connector(management_url, counter_party_address, contract_agreement_id):
    url = f"{management_url}/api/management/v3/transferprocesses"
    body = {
        "@context": {
            "@vocab": "https://w3id.org/edc/v0.0.1/ns/"
        },
        "@type": "TransferRequestDto",
        "connectorId": "provider",
        "counterPartyAddress": f"{counter_party_address}",
        "contractId": f"{contract_agreement_id}",
        "protocol": "dataspace-protocol-http",
        "transferType": "HttpData-PULL"
    }
    try:
        response = requests.post(url, json=body)
        response.raise_for_status()
        data = response.json()
        transfer_id = data.get("@id")
        return transfer_id
    except Exception as error:
        print(error)
        return None
