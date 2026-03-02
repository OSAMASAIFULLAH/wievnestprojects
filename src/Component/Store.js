import { create } from "zustand";
const useStore = create((set) => ({
  count: 1,
  user:"usama",
  increment: () => set((state) => ({ count: state.count + 1 })),
  setUser:(name)=>set({user:name})
}));
export default useStore;