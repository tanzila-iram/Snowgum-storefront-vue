import { Logger } from '@vue-storefront/core';
import { ApiContext } from '../../types';
import axios from 'axios';
export default async function getEwayAuth({ client, config }: ApiContext,) {
const auth =config.ewayAuth;
return auth;
}

