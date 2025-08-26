// get date from 30 days ago and transform into ISO format
var date = new Date();
date.setDate(date.getDate() - 30);
date = date.toISOString();

// // request 1st data batch - bikes and routes
// var routes_response = await fetch(process.env.VUE_APP_SCORPIO_ENDPOINT + 'ngsi-ld/v1/temporal/entities/?type=Vehicle&timerel=after&timeAt='+date+'&attrs=serviceStatus,location&limit=500');
// var routes_json_data = await routes_response.json();

// request 2st data batch - stations
var stations_response = await fetch(process.env.VUE_APP_SCORPIO_ENDPOINT + 'ngsi-ld/v1/temporal/entities/?type=BikeHireDockingStation&timerel=after&timeAt='+date+'&attrs=freeSlotNumber&limit=500');
var stations_json_data = await stations_response.json();

// // process 1st data batch - routes
// var routes_json_list = [];
// var route_count = new Map();

// // merge status and location data
// routes_json_data.forEach(bike => {
//     bike["serviceStatus"].forEach(status => {
//         status["property"] = "serviceStatus";
//         routes_json_list.push(status);
//     });
//     bike["location"].forEach(location => {
//         location["property"] = "location";
//         routes_json_list.push(location);
//     });
// });

// // order route points by time
// routes_json_list.sort((a,b) => (a["observedAt"] > b["observedAt"]) ? 1 : ((b["observedAt"] > a["observedAt"]) ? -1 : 0));

// // go through the ordered list and count the number of ocurrences of each location when the next status is "onRoute"
// var last_location = null;
// routes_json_list.forEach(status => {
//     if(status["property"] === "serviceStatus" && status["value"] === "onRoute") {
//         if(last_location !== null) {
//             if(route_count.has(last_location)) {
//                 route_count.set(last_location, route_count.get(last_location) + 1);
//             } else {
//                 route_count.set(last_location, 1);
//             }
//         }
//     } else if(status["property"] === "location") {
//         last_location = status["value"];
//     }
// });