/**
 * Live legacy Solana devnet verification toggle. While the validation services
 * stay offline, `/verify` and `/lab/paired-liveness` serve a local visual
 * walkthrough with no wallet prompt or network calls, `/embed/verify-popup`
 * shows an offline notice, and PulseProvider withholds relayer endpoints.
 */
export const LIVE_VERIFICATION_OPEN: boolean = false;
