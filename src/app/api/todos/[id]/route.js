import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import Todo from "@/models/Todo";
import { isValidObjectId } from "mongoose";

export const runtime = "nodejs";

export async function PUT(request, context) {
  await dbConnect();

  const { id } = await context.params; 
  if (!isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const body = await request.json();

  const updated = await Todo.findByIdAndUpdate(id, { $set: body }, { new: true, runValidators: true });
  if (!updated) {
    return NextResponse.json({ error: "Todo not found." }, { status: 404 });
  }
  return NextResponse.json(updated, { status: 200 });
}

export async function DELETE(request, context) {
  await dbConnect();

  const { id } = await context.params; 
  if (!isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const deleted = await Todo.findByIdAndDelete(id);
  if (!deleted) {
    return NextResponse.json({ error: "Todo not found." }, { status: 404 });
  }
  return NextResponse.json({ message: "Todo deleted" }, { status: 200 });
}
