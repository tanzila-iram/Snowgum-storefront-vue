#!/bin/sh
yarn build
export BACKEND_URL=http://spree.snowgum-nuxtjs.s2.ths.agency/
yarn start --hostname 0.0.0.0
