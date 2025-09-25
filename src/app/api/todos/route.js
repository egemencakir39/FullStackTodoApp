import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import Todo from "@/models/Todo";

export async function GET() {
  await dbConnect();
  const todos = await Todo.find({});
  return NextResponse.json(todos, { status: 200 });
}

export async function POST(request) {
    await dbConnect();
    const body = await request.json();

    if (!body.content || !body.userId) {
        return NextResponse.json({ error: "Content and userId are required." }, { status: 400 });
    }
    const newTodo = new Todo({
        content: body.content,
        userId: body.userId
    });
    return newTodo.save()
        .then((todo) => NextResponse.json(todo, { status: 201 }))
        .catch((error) => NextResponse.json({ error: error.message }, { status: 500 }));
}
