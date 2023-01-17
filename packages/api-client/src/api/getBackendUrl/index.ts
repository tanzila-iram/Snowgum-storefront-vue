import { Logger } from '@vue-storefront/core';
import { ApiContext } from '../../types';
import axios from 'axios';
export default async function getBackendUrl({ client, config }: ApiContext,) {
const url =config.backendUrl;
return url;
}

