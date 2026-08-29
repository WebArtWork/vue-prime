import { uuid } from '@wawjs/css-prime-utils/uuid';

/**
 * @deprecated since v4.3.0. Use `uuid` from @wawjs/css-prime-utils instead.
 * @param {string} prefix
 * @return {string}
 */
export default function (prefix = 'pv_id_') {
    return uuid(prefix);
}
