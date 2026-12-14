export interface Exit<K, V> {
    key: K;
    value: V;
}
/**
 * Keeps the previous item around while it animates out. Returns the exiting items (with the value they last
 * rendered), a callback that drops one once its exit ends, and `appear`, false only while the owner first mounts
 * so the initial item does not animate in.
 */
export declare function usePresence<K, V>(key: K, value: V): {
    exits: Exit<K, V>[];
    drop: (k: K) => void;
    appear: boolean;
};
