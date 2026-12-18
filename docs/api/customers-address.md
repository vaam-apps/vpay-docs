---
title: "Customers: the address and the GPS point"
description: The eight-component address, coordinates in microdegrees, and how an update replaces it.
status: built
sources:
  - docs/flows/customers/address-and-gps.md
skills:
  - vpay-customers
---

# The address, and the GPS point

Part of [Customers](/api/customers).

`address` is `null` or one nested object of eight nullable components: Stripe's six plus two of vpay's own.

```json
"address": {
  "line1": "12 Rue Njo-Njo", "line2": null,
  "city": "Douala", "state": null, "postal_code": null, "country": "CM",
  "latitude_microdeg": 4061000, "longitude_microdeg": 9786000
}
```

- **Coordinates are integers in microdegrees.** `4.061` is a `400`, not a value vpay rounds; no floating-point number appears anywhere on the API. Formal addressing is unreliable in the markets vpay serves, and a point is how a place is actually found.
- **Both halves or neither**, within ±90 000 000 and ±180 000 000.
- **`country` is ISO 3166-1 alpha-2**, upper-cased on the way in. Its shape is checked; it is not resolved against a list.
- **An update replaces the address whole**, coordinate included. Correcting a street means sending the city (and the point) again; `address=` clears it. A component-wise merge would assemble an address that was never anybody's.

Nothing in vpay captures a coordinate from a payer. The hosted checkout collects only an `msisdn`, and the payer-facing `/v1/browser` surface has no customer on it. Every coordinate is one a merchant's server sent.

Whether the checkout page should ever ask, and whether merchants should read back a coarser point by default, are open maintainer decisions.
