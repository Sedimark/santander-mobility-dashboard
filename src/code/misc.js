export function format_time(time,  expanded = false) {
	let hours = Math.floor(time/(1000*60*60));
	let minutes = Math.floor((time - hours*1000*60*60)/(1000*60));
	let seconds = Math.round((time - hours*1000*60*60 - minutes*1000*60)/1000);

	function toString(num) {
		return num < 10 ? "0" + num : num;
	}

  const h = hours ? toString(hours) + (expanded ? " hours " : "h:") : "";
  const m = toString(minutes) + (expanded ? " minutes " : "m:");
  const s = toString(seconds) + (expanded ? " seconds" : "s");

  return h + m + s;
};

export function format_bicycle_usage(data) {
	var time_dict = {};
	var max_minutes = 120;
	for (let i = 0; i <= max_minutes; i+=5) {
	  time_dict[i] = 0;
	}
  
	data.forEach(bike => {
	  let time = Math.min(Math.round(bike.time_seconds / (60 * 5)) * 5, max_minutes); 
	  time_dict[time]++;
	});
	
	return time_dict;
};

export function format_hourly_usage(data, days) {
	var hourly_dict = {};
	for (let i = 0; i < 24; i++) {
		let str = i.toString().padStart(2, '0') + 'h';
		hourly_dict[str] = Math.round(data[i] / days);
	}
	return hourly_dict;
};

export function format_weekly_usage(data, days) {
	var weekly_dict = {};
	const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
	for (let i = 0; i < 7; i++) {
		weekly_dict[weekdays[i]] = Math.round(data[i] / (days / 7));
	}
	return weekly_dict;
};

function get_distance(start, end) {
	return Math.sqrt(Math.pow(start[0] - end[0], 2) + Math.pow(start[1] - end[1], 2));
};

function get_closest_point(point, points, threshold = 0.0004) {
	let min_distance = Number.MAX_VALUE;
	let closest_point = points[0];

	points.forEach(p => {
		let distance = get_distance(point, p);
		if (distance < min_distance) {
			min_distance = distance;
			closest_point = p;
		}
	});

	if (min_distance < threshold) {
		return closest_point;
	} else {
		return null;
	}
}

export function format_routes_to_heatmap(data) {
	var heatmap = {};
	let max_ocurrences = 0;
	var coords_list = [[0,0]];

	data.forEach(route => {
		let start = route.from;
		let end = route.to;

		// get distance between start and end
		let distance = get_distance(start, end);
		let extra_points = Math.floor(distance / 0.0005);

		// add extra points between start and end
		for (let i = 1; i <= extra_points; i++) {
			let x = start[0] + (end[0] - start[0]) * i / (extra_points + 1);
			let y = start[1] + (end[1] - start[1]) * i / (extra_points + 1);
			let point = [x, y];

			let closest_point = get_closest_point(point, coords_list);
			if (closest_point === null) {
				coords_list.push(point);
			} else {
				point = closest_point;
			}

			if (heatmap[point] === undefined) {
				heatmap[point] = 1;
			} else {
				heatmap[point]++;
				if (heatmap[point] > max_ocurrences) {
					max_ocurrences = heatmap[point];
					// console.log(max_ocurrences);
				}
			}
		}
	});

	// format heatmap to array
	let heatmap_array = [];
	for (let point in heatmap) {
		let value = heatmap[point];
		point = [point.split(",")[0], point.split(",")[1]];
		heatmap_array.push([point[0], point[1], 3*value/max_ocurrences]);
	}
	
	// console.log(heatmap_array);
	return heatmap_array;
}


