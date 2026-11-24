import koffi from 'koffi'
import { cHRESULT } from '../chore/ctypes.js'
import type { HRESULT } from '../chore/types.js'
import type { COINIT_ } from '../ole32/consts.js'
import { cDWORD, cP_VOID } from '../internals.js'

const olel32 = koffi.load('ole32.dll')

/**
 * Initializes the COM library for use by the calling thread, sets the thread's concurrency model,
 * and creates a new apartment for the thread if one is required.
 *
 * https://learn.microsoft.com/en-us/windows/win32/api/combaseapi/nf-combaseapi-coinitializeex
 */
export function CoInitializeEx(coInit: COINIT_): HRESULT {
    CoInitializeEx.native ??= olel32.func('CoInitializeEx', cHRESULT, [ cP_VOID, cDWORD ])
    return CoInitializeEx.native(null, coInit)
}
