import { useDispatch, useSelector } from "react-redux";
import { StoreDispatch, StoreState } from "../store";

export const useStoreSelector = useSelector.withTypes<StoreState>();
export const useStoreDispatch = useDispatch.withTypes<StoreDispatch>();
