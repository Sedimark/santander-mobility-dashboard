//import {format_time, format_bicycle_usage, format_hourly_usage, format_weekly_usage, format_routes_to_heatmap} from './misc.js'
//import * as ContextBroker from './context_broker_requests.js'

/*
// Stations (BikeHireDockingStation) data processing
export async function process_stations_data(date, days) {
	try{
		let usage_list = await process_stations_usage(date, days);
		let names_list = await ContextBroker.get_stations_name_and_location();

		// Store stations name in dictionary with station id as key
		var rows = names_list.map(station => ({
			name: station.stationName,
			location: station.location.coordinates,
			bicycles: usage_list.find(usage => usage.station == station.id).bicycles,
			waiting: usage_list.find(usage => usage.station == station.id).waiting
		}));

		localStorage.setItem("list_and_map_of_stations", JSON.stringify(rows));
		// console.log("list_and_map_of_stations stored in local storage");

	} catch (error) {
		console.error(error);
	}
};

async function process_stations_usage(date, days) {

	try{
		var result = await ContextBroker.get_stations_temporal_availablebikenumber(date);

		let data_list = result.map(station => {
			station.availableBikeNumber.reverse();

			let bicycles = 0;
			let previous_number = station.availableBikeNumber[0].value;

			let waiting = 0;
			let previous_date = null;
			if (previous_number == 0) {
				previous_date = new Date(station.availableBikeNumber[0].observedAt);
			}

			station.availableBikeNumber.slice(1).forEach(availableBikeNumber => {
				bicycles += Math.abs(previous_number - availableBikeNumber.value);
				previous_number = availableBikeNumber.value;

				if (availableBikeNumber.value == 0 && !previous_date) {
					previous_date = new Date(availableBikeNumber.observedAt);
				}
				if (availableBikeNumber.value > 0 && previous_date) {
					waiting += Math.abs(previous_date - new Date(availableBikeNumber.observedAt));
					previous_date = null;
				}
			});

			return {
				station: station.id,
				bicycles: Math.ceil(bicycles/days),
				waiting: format_time(waiting/days, false)
			};
		});

		return data_list;

	} catch (error) {
		console.error(error);
	}
};

// Bicycles (Vehicle) data processing
export async function processing_bikes_data(date, days) {

	try{
		var result = await ContextBroker.get_bicycles_temporal_status_and_location(date);

		var total_trips = 0;
		var total_time = 0;
		var route_list = [];
		var hourly_list = Array(24).fill(0);
		var weekly_list = Array(7).fill(0);

		var time_list = result.map(bike => {
			var processed_routes = [];

			//merge status and location data
			bike.serviceStatus.forEach(status => {
					processed_routes.push({
						property: "serviceStatus",
						value: status.value,
						observedAt: status.observedAt
					});
			});

			bike.location.forEach(location => {
					processed_routes.push({
						property: "location",
						value: location.value,
						observedAt: location.observedAt
					});
			});

			processed_routes.sort((a, b) => new Date(a.observedAt) - new Date(b.observedAt));

			let bike_time = 0;
			let last_timestamp = null;
			let last_location = null;
			let onRoute = false;
			let routeFinished = false;

			processed_routes.forEach(snapshot => {
				// location
				if (snapshot.property == "location") {
					if (routeFinished) {
						routeFinished = false;
						if (snapshot.value.coordinates[0] != 0 && last_location[0] != 0 && snapshot.value.coordinates[1] != 0 && last_location[1] != 0) {
							route_list.push({
								from: last_location,
								to: snapshot.value.coordinates
							});
						 }
					}
					last_location = snapshot.value.coordinates;
				}

				// status
				else if (snapshot.value == "onRoute" && !onRoute) {
					onRoute = true;
					last_timestamp = new Date(snapshot.observedAt);
				}
				else if (snapshot.value == "parked" && onRoute) {
					onRoute = false;
					routeFinished = true;
					bike_time += new Date(snapshot.observedAt) - last_timestamp;
					hourly_list[last_timestamp.getHours()]++;
					weekly_list[last_timestamp.getDay()]++;
					total_trips++;
				}
				else if (snapshot.value != "onRoute" && snapshot.value != "parked") {
					onRoute = false;
				}
			});

			total_time += bike_time;
			bike_time /= days;

			return {
					bike: bike.id,
					time_seconds: bike_time/1000,
					time_string: format_time(bike_time, false),
			};
	  });
		
		total_time /= (total_trips);
		total_time = format_time(total_time, true);

		var formatted_data = format_bicycle_usage(time_list);
		var formatted_hourly = format_hourly_usage(hourly_list, days);
		var formatted_weekly = format_weekly_usage(weekly_list, days);
		var formatted_routes = format_routes_to_heatmap(route_list);

		// Store data in local storage
		localStorage.setItem("average_trip_time", JSON.stringify(total_time));
		// console.log("average_trip_time stored in local storage");
		// EventBus.average_trip_time = true;

		localStorage.setItem("chart_mean_time_usage", JSON.stringify(formatted_data));
		// console.log("chart_mean_time_usage stored in local storage");

		localStorage.setItem("chart_hourly_time_usage", JSON.stringify(formatted_hourly));
		// console.log("chart_hourly_time_usage stored in local storage");

		localStorage.setItem("chart_weekly_time_usage", JSON.stringify(formatted_weekly));
		// console.log("chart_weekly_time_usage stored in local storage");
		
		localStorage.setItem("routes", JSON.stringify(formatted_routes));
		// console.log("routes stored in local storage");
		
	} catch (error) {
		console.error(error);
	}
};
*/
import data from '../data/localStorage.json' assert { type: 'json' };

// Get data from processing server
export async function get_data_from_processing_server() {
	try{
		// PROXY let response = await fetch("/processingserver/localStorage");
		// CORS let response = await fetch("http://localhost:4010/localStorage");
		// let data = await response.json();
		// read data from private local file

		localStorage.setItem("list_and_map_of_stations", data["list_and_map_of_stations"]);
		localStorage.setItem("average_trip_time", data["average_trip_time"]);
		localStorage.setItem("chart_mean_time_usage", data["chart_mean_time_usage"]);
		localStorage.setItem("chart_hourly_time_usage", data["chart_hourly_time_usage"]);
		localStorage.setItem("chart_weekly_time_usage", data["chart_weekly_time_usage"]);
		localStorage.setItem("routes", data["routes"]);
		return;
	} catch (error) {
		console.error(error);
	}
}