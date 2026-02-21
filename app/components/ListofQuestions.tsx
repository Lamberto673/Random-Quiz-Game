"use client";
import { useEffect, useState } from "react";
import { useUser } from "@stackframe/stack";
import ListofAnswers from "./ListofAnswers";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";

const ListofQuestions = () => {
  const user = useUser();
  const key = `QuizProgress_${user?.id}`;
  const [count, setCount] = useState<number>(0);
  const [data, setData] = useState<any>(null);
  const [points, setPoints] = useState<number>(0);
  // const [Answer, setAnswer] = useState<string>("");

  useEffect(() => {
    fetch(
      "https://raw.githubusercontent.com/joebandenburg/fibbage-questions/master/questions.json",
    )
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  useEffect(() => {
    if (!user?.id) return;
    const saved = localStorage.getItem(key);
    if (saved) {
      const parsed = JSON.parse(saved);
      setCount(parsed.count);
      setPoints(parsed.score);
    }
  }, [user?.id]);

  useEffect(() => {
    if (!user?.id) return;
    localStorage.setItem(key, JSON.stringify({ count, score: points }));
  }, [count, points, user?.id]);

  if (!data) return <div>Loading...</div>;

  return (
    <>
      <div className="flex  flex-col justify-center items-center">
        <div className="border-2 border-[rgb(51,51,51)] p-5  w-200 overflow-auto text-center rounded-t-lg text-2xl  transform-border bg-white">
          {data.normal[count]?.question &&
            count <= 281 &&
            data.normal[count]?.question}
        </div>
        <div className="bg-[rgb(38,38,38)] w-200 h-2 rounded-b-2xl" />
        <div>Points: {points}</div>
        <ListofAnswers
          count={count}
          onAnswer={(correct) => {
            setPoints((p) => (correct ? p + 1 : p));
            setCount((c) => (correct ? c : c));
          }}
        />
        <div className="flex justify-center items-center gap-5 m-2.5 ">
          <button
            className="bg-white cursor-pointer border border-black rounded-full  w-20 h-10 mb-2.5 hover:-translate-y-1 transition duration-150 ease-in"
            onClick={() => setCount(count <= 0 ? count : count - 1)}
          >
            <FontAwesomeIcon className="mr-1" icon={faArrowLeft} />
            Prev
          </button>
          <button
            className="bg-white  cursor-pointer border border-black rounded-full  w-20 h-10 mb-2.5 hover:-translate-y-1 transition duration-150 ease-in"
            onClick={() => setCount(count + 1)}
          >
            Next
            <FontAwesomeIcon className="ml-1" icon={faArrowRight} />
          </button>
        </div>
      </div>
    </>
  );
};

export default ListofQuestions;
