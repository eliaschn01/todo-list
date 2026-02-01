import React, { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import "tailwindcss";
import { Button } from "./components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "./components/ui/input-group";
import { TrashIcon } from "@heroicons/react/24/outline";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./components/ui/alert-dialog";

function App() {
  const [todos, setTodos] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [editValue, setEditValue] = useState("");
  const deleteTodo = (indexToDelete: number) => {
    setTodos(todos.filter((_, index) => index !== indexToDelete));
  };
  const addTodo = () => {
    if (input.trim() === "") return; // prevent empty
    setTodos([...todos, input]);
    setInput(""); // clear input
  };
// Pass the index so the function knows which card is being changed
const editTodo = (indexToEdit: number) => {
  // 1. Create a copy of the current list
  const newTodos = [...todos];

  // 2. Replace the old text with your "scratchpad" value (editValue)
  newTodos[indexToEdit] = editValue;

  // 3. Update the actual list state (this makes the card change!)
  setTodos(newTodos);

  // 4. Optional: clear the scratchpad
  setEditValue("");
};

  return (
    <>
      <Card className="w-120 h-200 relative">
        <InputGroup className="w-100 h-10 absolute left-10">
          <InputGroupInput
            placeholder="Input Task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          ></InputGroupInput>
        </InputGroup>
        <Button
          className="w-14 h-8 !bg-black color-white !rounded-md absolute right-10 top-20 mt-0 p-0"
          onClick={addTodo}
        >
          Add
        </Button>
        <div className="flex flex-col gap-4 w-[300px] ml-22 mt-30">
          {todos.map((todo, index) => (
            <Card
              key={index}
              className="bg-black text-white h-24 p-4 font-sans relative p-0"
            >
              <text className="absolute top-8 left-5">{todo}</text>
              <Button
                className="!bg-white w-6 h-8 absolute right-2 bottom-2 p-0 m-0 "
                onClick={() => deleteTodo(index)}
              >
                <TrashIcon className="text-black h-4 w-4"></TrashIcon>
              </Button>
              <Button className="!bg-white w-6 h-8 absolute right-15 text-black   bottom-2 p-0 m-0 ">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" className="w-6">
                      {" "}
                      <PencilSquareIcon className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>

                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        <InputGroupInput
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                        ></InputGroupInput>
                      </AlertDialogTitle>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                      <AlertDialogCancel
                        variant="outline"
                        size="default"
                        className="!text-black"
                      >
                        Cancel
                      </AlertDialogCancel>

                      <AlertDialogAction
                        variant="default"
                        size="default"
                        className="!text-black"
                     onClick={() => editTodo(index)}
                      >
                        Continue
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </Button>
            </Card>
          ))}
        </div>
      </Card>
    </>
  );
}

export default App;
