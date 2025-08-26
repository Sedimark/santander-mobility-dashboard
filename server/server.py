from datetime import datetime, timedelta
from flask import Flask, jsonify
from waitress import serve
from processing import process_stations_data, process_bikes_data, process_stations_data_incremental, process_bikes_data_incremental, localStorage
import os, inspect, threading, logging, json

PROGRAM_NAME = inspect.stack()[0][1].split('.py', 1)[0].split('\\')[-1].split('/')[-1]
PROGRAM_PATH = os.path.dirname(os.path.realpath(__file__))
LOG_LEVEL = 10
LOG_MAX_FILE_SIZE_BYTES = 1024 * 1024 * 10
LOG_MAX_NUMBER_FILES = 2

# Set up logger
logger = logging.getLogger(PROGRAM_NAME + "_logger")
if not os.path.exists(PROGRAM_PATH + '/logs/'):
    os.makedirs(PROGRAM_PATH + '/logs/')

from logging.handlers import RotatingFileHandler
handler = RotatingFileHandler(PROGRAM_PATH + '/logs/' + PROGRAM_NAME + '.log',
                              maxBytes=LOG_MAX_FILE_SIZE_BYTES,
                              backupCount=LOG_MAX_NUMBER_FILES)
formatter = logging.Formatter('{asctime} {levelname:<8s} | {filename}:{lineno:<4} [{funcName:^30s}] | {message}', style='{')
handler.setFormatter(formatter)
logger.addHandler(handler)
logger.setLevel(LOG_LEVEL)

app = Flask(__name__)
days = 150 # 31+31+30+31+30 # 28
starting_date = datetime(2025, 2, 15) - timedelta(days=150) # done: 15 to 150
last_incremental = None

# Update data function
def update_data():
    print("Updating data...")
    global localStorage
    try:
        with open(PROGRAM_PATH + '/localStorage.json', 'r') as f:
            localStorage = json.load(f)
    except FileNotFoundError:
        localStorage['total_days'] = 150
    
    # Monthly section
    #date = (datetime.now() - timedelta(days=days)).isoformat(timespec="seconds") + 'Z'
    date = starting_date.isoformat(timespec="seconds") + 'Z'
    process_stations_data(date, days)
    process_bikes_data(date, days)
    
    # Incremental section
    # global last_incremental
    # today = datetime.date(datetime.now())
    # total_days = json.loads(localStorage['total_days'])
    # if last_incremental == today:
    #     print("Data loaded from ",date," to ",datetime.now())
    #     return
    # date = (datetime.now() - timedelta(days=1)).isoformat(timespec="seconds") + 'Z'
    # process_stations_data_incremental(date, total_days)
    # process_bikes_data_incremental(date, total_days)
    # localStorage['total_days'] = json.dumps(total_days + 1)
    # last_incremental = datetime.date(datetime.now())
    
    # with open(PROGRAM_PATH + '/localStorage.json', 'w') as f:
    #     json.dump(localStorage, f)
    print("Data loaded from",date,"to",(datetime.fromisoformat(date[0:10]) + timedelta(days=15)).isoformat(timespec="seconds") + 'Z')

# Update data call function (to be called every 24 hours)
@app.route('/updateData', methods=['GET'])
def update_data_route():
    thread = threading.Thread(target=update_data)
    thread.start()
    return jsonify({"message": "Data processing triggered successfully"}), 200

# Get processed data
@app.route('/localStorage', methods=['GET'])
def get_local_storage():
    global localStorage
    try:
        with open(PROGRAM_PATH + '/localStorage.json', 'r') as f:
            localStorage = json.load(f)
    except FileNotFoundError:
        localStorage['total_days'] = 150
    return jsonify(localStorage), 200

if __name__ == "__main__":
    update_data()
    print("Serving on port 4010")
    serve(app, host='0.0.0.0', port=4010)
