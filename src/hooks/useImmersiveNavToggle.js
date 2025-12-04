/**
 * useImmersiveNavToggle
 * This hook exists because the Reels page locks the window scroll and uses
 * gestures to move between items, so the usual MUI useScrollTrigger logic
 * never fires there. By dispatching the same immersive-nav-toggle event that
 * the navbar already understands, we keep the hide/show behavior consistent
 * with the rest of the app while still supporting other immersive views that
 * might need the same manual control.
 */
import { useCallback, useEffect, useRef } from 'react';

const IMMERSIVE_EVENT = 'immersive-nav-toggle';

const useImmersiveNavToggle = ({ initialState = true } = {}) => {
    const lastStateRef = useRef(null);

    const setVisibility = useCallback((state) => {
        if (typeof window === 'undefined') return;
        if (lastStateRef.current === state) return;
        lastStateRef.current = state;
        window.dispatchEvent(new CustomEvent(IMMERSIVE_EVENT, { detail: state }));
    }, []);

    useEffect(() => {
        setVisibility(initialState);
        return () => {
            setVisibility(null);
        };
    }, [initialState, setVisibility]);

    return setVisibility;
};

export default useImmersiveNavToggle;
