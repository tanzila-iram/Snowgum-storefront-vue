import { Logger } from '@vue-storefront/core';
import { ApiContext } from '../../types';
import axios from 'axios';
export default async function getBrainTreeAuth({ client, config }: ApiContext,) {
const auth =config.braintreeAuth;
return config;
}

