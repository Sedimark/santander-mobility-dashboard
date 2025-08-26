#!/bin/bash

URL="http://localhost:4010/updateData"
curl -s -o /dev/null -w "%{http_code}" "$URL"
