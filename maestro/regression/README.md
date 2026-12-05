# Ghaith regression automation

Maestro flows for the **Ghaith** water sales and delivery app, built from the business requirements and the technical design. They cover the client journey and the delegate (driver) journey screen by screen.

---

## Project structure

```text
maestro\regression\
├── flows\
│   ├── 00_onboarding\                   # Start and welcome screens
│   │   ├── 01_welcome_screens.yaml      # Go through the three welcome screens
│   │   └── 02_choose_role.yaml          # Choose the account type (client / delegate)
│   ├── 01_auth\                         # Sign-in and verification
│   │   ├── 01_login_client.yaml         # Client sign-in with a mobile number
│   │   ├── 02_login_delegate.yaml       # Delegate sign-in
│   │   ├── 03_verify_otp.yaml           # Enter and confirm the OTP code
│   │   └── 04_complete_profile.yaml     # Complete the profile or continue as a guest
│   ├── 02_client_flows\                 # Full client journey
│   │   ├── 01_location_and_map.yaml     # Set the location on the map and the city
│   │   ├── 02_home_screen.yaml          # Home, banners and search
│   │   ├── 03_product_details_and_min_qty.yaml # Product details and minimum quantity
│   │   ├── 04_cart_and_schedule.yaml    # Cart and delivery slot calendar
│   │   ├── 05_checkout_and_payment.yaml # Payment (cash, online, wallet)
│   │   ├── 06_orders_tracking.yaml      # Order tracking and status changes
│   │   ├── 07_cancel_order_with_reason.yaml # Cancel an order with a required reason
│   │   ├── 08_client_chat.yaml          # Client chat with the delegate
│   │   ├── 09_wallet_and_referral.yaml  # Wallet and invite-a-friend points
│   │   └── 10_profile_and_saved_addresses.yaml # Saved addresses and static pages
│   └── 03_delegate_flows\               # Full delegate journey
│       ├── 01_delegate_home_and_calendar.yaml # Delegate dashboard and hourly capacity
│       ├── 02_delegate_orders_list.yaml # Orders list and sorting
│       ├── 03_order_execution_and_status_change.yaml # Start delivery and update the status
│       ├── 04_modify_delivery_time.yaml # Change the delivery time at the client's request
│       ├── 05_delegate_chat_and_reports.yaml # Delegate chat and issue reports
│       └── 06_delivered_and_rating.yaml # Confirm delivery and rate the client
├── suites\                              # Test suites
│   ├── smoke_test.yaml                  # Quick stability check
│   ├── client_journey.yaml              # Client journey from start to home
│   └── full_regression.yaml             # All screens
├── run_all.bat                          # Run the full regression
├── run_client_journey.bat               # Run the client journey
└── run_smoke.bat                        # Run the smoke test
```

---

## How to run

### The easy way
Double-click:
```cmd
run_all.bat
```
or, for the quick check:
```cmd
run_smoke.bat
```

### From the command line (CMD)
```cmd
cd maestro\regression
maestro test suites\smoke_test.yaml
```

### Test account
The flows use the test numbers `500500500` (client) and `555555555` (delegate), with OTP `1234`. To use other numbers:
```cmd
maestro test -e CLIENT_PHONE=5xxxxxxxx -e DELEGATE_PHONE=5xxxxxxxx -e OTP_CODE=1234 suites\full_regression.yaml
```
