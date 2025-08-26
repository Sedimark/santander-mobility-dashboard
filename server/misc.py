import math
from scipy.spatial import KDTree

def format_time(time, expanded=False):
    hours = math.floor(time / (60 * 60))
    minutes = math.floor((time - hours * 60 * 60) / (60))
    seconds = round(time - hours * 60 * 60 - minutes * 60)

    def to_string(num):
        return f"0{num}" if num < 10 else str(num)

    h = f"{to_string(hours)}{' hours ' if expanded else 'h:'}" if hours else ""
    m = f"{to_string(minutes)}{' minutes ' if expanded else 'm:'}"
    s = f"{to_string(seconds)}{' seconds' if expanded else 's'}"

    return h + m + s

def unformat_time(time, expanded=False):
    time = time.split(' ') if expanded else time.split(':')
    
    hours = int(time[0][:2]) if expanded else int(time[0][:2])
    minutes = int(time[2][:2]) if expanded else int(time[1][:2])
    seconds = int(time[4][:2]) if expanded else int(time[2][:2])
    
    return hours * 60 * 60 + minutes * 60 + seconds
    

def format_bicycle_usage(data,max_minutes=20):
    width = 1
    time_dict = {i: 0 for i in range(0, max_minutes+1, width)}
    
    for bike in data:
        time = min(round(bike['time_seconds'] / (60 * width)) * width, max_minutes)
        time_dict[time] += 1
    
    return time_dict


def format_hourly_usage(data, days):
    hourly_dict = {}
    
    for i in range(24):
        str_hour = f"{str(i).zfill(2)}h"
        hourly_dict[str_hour] = round(data[i] / days)
    
    return hourly_dict


def format_weekly_usage(data, days):
    weekly_dict = {}
    weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    
    for i in range(7):
        weekly_dict[weekdays[i]] = round(data[i] / (days / 7))
    
    return weekly_dict


def get_distance(start, end):
    return math.sqrt((start[0] - end[0]) ** 2 + (start[1] - end[1]) ** 2)


def get_closest_point(point, points, threshold=0.0002):
    min_distance = float('inf')
    closest_point = points[0]

    for p in points:
        distance = get_distance(point, p)
        if distance < min_distance:
            min_distance = distance
            closest_point = p

    return closest_point if math.sqrt(min_distance) < threshold else None


def format_routes_to_heatmap_old(data):
    heatmap = {}
    max_occurrences = 0
    coords_list = [[0, 0]]
    threshold = 0.0002
    
    kd_tree = KDTree(coords_list)

    for route in data:
        start = route['from']
        end = route['to']
        if(start[0] > 43.495 or start[0] < 43.434 or end[0] > 43.495 or end[0] < 43.434 or start[1] > -3.762 or start[1] < -3.874 or end[1] > -3.762 or end[1] < -3.874):
            continue # ignore all points out of bounds

        # get distance between start and end
        distance = get_distance(start, end)
        extra_points = math.floor(distance / 0.0004)

        # add extra points between start and end
        for i in range(1, extra_points + 1):
            x = start[0] + (end[0] - start[0]) * i / (extra_points + 1)
            y = start[1] + (end[1] - start[1]) * i / (extra_points + 1)
            point = [x, y]
            
            # KDtTree for efficient and fast nearest neighbor search
            distance, idx = kd_tree.query(point)
            closest_point = coords_list[idx] if distance < threshold else None

            if closest_point is None:
                coords_list.append(point)
            else:
                point = closest_point

            if tuple(point) not in heatmap:
                heatmap[tuple(point)] = 1
            else:
                heatmap[tuple(point)] += 1
                if heatmap[tuple(point)] > max_occurrences:
                    max_occurrences = heatmap[tuple(point)]
                    # print(max_occurrences)
                    
        kd_tree = KDTree(coords_list)

    # format heatmap to array
    heatmap_array = [[float(pt[0]), float(pt[1]), 3 * val / max_occurrences] for pt, val in heatmap.items()]

    # print(heatmap_array)
    return heatmap_array

def format_routes_to_heatmap_kdtree(data):
    heatmap = {}
    max_occurrences = 0
    coords_list = [[0, 0]]
    threshold = 0.0002
    
    kd_tree = KDTree(coords_list)

    for route in data:
        route_coords = route['coordinates_with_speed']
        start = route_coords[0]['coordinate']
        start.reverse()
        end = route_coords[-1]['coordinate']
        end.reverse()
        if(start[0] > 43.495 or start[0] < 43.434 or end[0] > 43.495 or end[0] < 43.434 or start[1] > -3.762 or start[1] < -3.874 or end[1] > -3.762 or end[1] < -3.874):
            continue # ignore all points out of bounds
        
        # get distance between start and end
        distance = get_distance(start, end)

        # add extra points between start and end
        for coords in route_coords:
            point = coords['coordinate']
            point.reverse()
            
            # KDtTree for efficient and fast nearest neighbor search
            distance, idx = kd_tree.query(point)
            closest_point = coords_list[idx] if distance < threshold else None

            if closest_point is None:
                coords_list.append(point)
            else:
                point = closest_point

            if tuple(point) not in heatmap:
                heatmap[tuple(point)] = 1
            else:
                heatmap[tuple(point)] += 1
                if heatmap[tuple(point)] > max_occurrences:
                    max_occurrences = heatmap[tuple(point)]
                    # print(max_occurrences)
                    
        kd_tree = KDTree(coords_list)

    # format heatmap to array
    heatmap_array = [[float(pt[0]), float(pt[1]), 3 * val / max_occurrences] for pt, val in heatmap.items()]

    # print(heatmap_array)
    return heatmap_array

def format_routes_to_heatmap(data):
    heatmap = {}
    max_occurrences = 0

    for route in data:
        route_coords = route['coordinates_with_speed']
        start = route_coords[0]['coordinate']
        start.reverse()
        end = route_coords[-1]['coordinate']
        end.reverse()
        if(start[0] > 43.495 or start[0] < 43.434 or end[0] > 43.495 or end[0] < 43.434 or start[1] > -3.762 or start[1] < -3.874 or end[1] > -3.762 or end[1] < -3.874):
            continue # ignore all points out of bounds

        # add extra points between start and end
        for coords in route_coords:
            point = coords['coordinate']
            point.reverse()
            
            if point[0] > 43.495 or point[0] < 43.434 or point[1] > -3.762 or point[1] < -3.874:
                continue

            if tuple(point) not in heatmap:
                heatmap[tuple(point)] = 1
            else:
                heatmap[tuple(point)] += 1
                if heatmap[tuple(point)] > max_occurrences:
                    max_occurrences = heatmap[tuple(point)]
                    # print(max_occurrences)

    # format heatmap to array
    heatmap_array = [[float(pt[0]), float(pt[1]), 4 * val / max_occurrences] for pt, val in heatmap.items()]

    # print(heatmap_array)
    return heatmap_array

def format_routes_to_heatmap_start_end_only(data):
    heatmap = {}
    max_occurrences = 0
    coords_list = [[0, 0]]

    for route in data:
        route_coords = route['coordinates_with_speed']
        start = route_coords[0]['coordinate']
        start.reverse()
        end = route_coords[-1]['coordinate']
        end.reverse()
        if(start[0] > 43.495 or start[0] < 43.434 or end[0] > 43.495 or end[0] < 43.434 or start[1] > -3.762 or start[1] < -3.874 or end[1] > -3.762 or end[1] < -3.874):
            continue # ignore all points out of bounds
        
        if tuple(start) not in heatmap:
            heatmap[tuple(start)] = 1
        else:
            heatmap[tuple(start)] += 1
            if heatmap[tuple(start)] > max_occurrences:
                max_occurrences = heatmap[tuple(start)]
                
        if tuple(end) not in heatmap:
            heatmap[tuple(end)] = 1
        else:
            heatmap[tuple(end)] += 1
            if heatmap[tuple(end)] > max_occurrences:
                max_occurrences = heatmap[tuple(end)]

    # format heatmap to array
    heatmap_array = [[float(pt[0]), float(pt[1]), 7 * val / max_occurrences] for pt, val in heatmap.items()]

    # print(heatmap_array)
    return heatmap_array
