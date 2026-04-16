#!/bin/bash

API_URL="http://localhost:3001/api"
TEST_EMAIL="test@example.com"
AUTH_HEADER="Authorization: Bearer test-token"

echo "--- Testing GET /user (without auth) ---"
curl -s "$API_URL/user?email=$TEST_EMAIL" | jq .

echo -e "\n--- Testing GET /user (with auth) ---"
curl -s -H "$AUTH_HEADER" "$API_URL/user?email=$TEST_EMAIL" | jq .

echo -e "\n--- Testing GET /usage ---"
curl -s -H "$AUTH_HEADER" "$API_URL/usage?email=$TEST_EMAIL" | jq .

echo -e "\n--- Testing POST /update-usage ---"
curl -s -X POST "$API_URL/update-usage" \
     -H "$AUTH_HEADER" \
     -H "Content-Type: application/json" \
     -d "{\"email\": \"$TEST_EMAIL\"}" | jq .

echo -e "\n--- Testing POST /create-payment ---"
curl -s -X POST "$API_URL/create-payment" \
     -H "$AUTH_HEADER" \
     -H "Content-Type: application/json" \
     -d "{\"email\": \"$TEST_EMAIL\", \"plan\": \"pro\"}" | jq .

echo -e "\n--- Testing POST /webhook (without signature) ---"
curl -s -X POST "$API_URL/webhook" \
     -H "Content-Type: application/json" \
     -d "{\"event\": \"charge.success\"}"
echo -e "\n(Expected 401 Unauthorized above)"
