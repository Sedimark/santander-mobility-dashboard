function set_requestOptions(method, context_url) {
	const myHeaders = new Headers();
	myHeaders.append("Link", "<" + context_url + ">;rel=\"http://www.w3.org/ns/json-ld#context\";type=\"application/ld+json\"");
	myHeaders.append("Accept", "application/ld+json");
	
	const requestOptions = {
		method: method,
		headers: myHeaders,
		redirect: "follow",
		// mode: 'cors'
	};

	return requestOptions;
};

export async function get_stations_name_and_location() {
	const requestOptions = set_requestOptions("GET", "https://raw.githubusercontent.com/smart-data-models/dataModel.Transportation/master/context.jsonld");
	try{
		var response = await fetch("/contextbroker/entities/?type=BikeHireDockingStation&attrs=stationName,location&options=keyValues&limit=500", requestOptions);
		var result = await response.json();
		
		return result;
		
	} catch (error) {	
		console.error(error);
	}
};

export async function get_stations_temporal_availablebikenumber(date) {	
	const requestOptions = set_requestOptions("GET", "https://raw.githubusercontent.com/smart-data-models/dataModel.Transportation/master/context.jsonld");
	try{
		var response = await fetch("/contextbroker/temporal/entities/?type=BikeHireDockingStation&timerel=after&timeAt="+date+"&attrs=availableBikeNumber&limit=500&lastN=5000", requestOptions);
		var result = await response.json();

		return result;

	} catch (error) {	
		console.error(error);
	}
};

export async function get_bicycles_temporal_status_and_location(date) {
	const requestOptions = set_requestOptions("GET", "https://raw.githubusercontent.com/smart-data-models/dataModel.Transportation/master/context.jsonld");
	try{
		var response = await fetch("/contextbroker/temporal/entities/?type=Vehicle&timerel=after&timeAt="+date+"&attrs=serviceStatus,location&limit=500&lastN=5000", requestOptions);
		var result = await response.json();

		return result;

	} catch (error) {	
		console.error(error);
	}
};