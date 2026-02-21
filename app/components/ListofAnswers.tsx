"use client";
import { useEffect, useMemo, useState } from "react";

const shuffle = (Array: string[]) => {
  const array = [...Array];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

const ListofAnswers = ({
  count,
  onAnswer,
}: {
  count: number;
  onAnswer: (correct: boolean) => void;
}) => {
  const [data, setData] = useState<any>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  useEffect(() => {
    fetch(
      "https://raw.githubusercontent.com/joebandenburg/fibbage-questions/master/questions.json",
    )
      .then((data) => data.json())
      .then((json) => setData(json));
  }, []);
  const options = useMemo(
    () =>
      data
        ? shuffle([
            ...data.normal[count].suggestions.slice(0, 5),
            data.normal[count].answer,
          ])
        : [],
    [data, count],
  );
  if (!data) return <div>Loading...</div>;
  const selected = answers[count] ?? null;
  const check = (e: any) => {
    if (selected) return;
    setAnswers((prev) => ({ ...prev, [count]: e }));
    onAnswer(e === data.normal[count].answer);
  };
  return (
    <div className="grid grid-cols-2 ">
      {options.map((e) => {
        const isCorrect = e === data.normal[count].answer;
        const isSelected = e === selected;
        let highlight = selected
          ? isCorrect
            ? "bg-green-400"
            : isSelected
              ? "bg-red-400"
              : ""
          : "";

        return (
          <div
            className={`border border-black p-5 m-0.5 w-100 text-center overflow-auto hover:scale-105 duration-400 ease-in-out rounded-lg ${highlight || "bg-[linear-gradient(to_right,#b4def0_50%,white_50%)] bg-size-[200%_100%] bg-right hover:bg-left transition-[background-position]"}`}
            key={e}
          >
            <button
              onClick={() => check(e)}
              className={`cursor-pointer text-2xl`}
              disabled={!!selected}
            >
              {e}
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ListofAnswers;
