"use client";
import Container from "@/components/ui/Container";
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  incrementByAmount,
} from "@/redux/features/counterSlice";

const TestPage = () => {
  const dispatch = useDispatch();
  const { value } = useSelector((state) => state.counter);
  return (
    <Container className="mt-20">
      <label className="text-black">{value}</label>
      <button
        className=" block text-black outline"
        onClick={() => {
          dispatch(increment());
        }}
      >
        {" "}
        Click me for increment
      </button>

      <button
        className=" block text-black outline"
        onClick={() => {
          dispatch(decrement());
        }}
      >
        {" "}
        Click me for decrement
      </button>

      <button
        className=" block text-black outline"
        onClick={() => {
          dispatch(incrementByAmount(5));
        }}
      >
        {" "}
        Click me for increment by 5
      </button>
    </Container>
  );
};

export default TestPage;
