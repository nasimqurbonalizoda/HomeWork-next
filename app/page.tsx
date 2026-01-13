import {
  getTodos,
  addTodo,
  deleteTodo,
  toggleTodo,
  editTodo,
} from "./actions/todo";
import { Trash2, CheckCircle, Circle, Save, Plus } from "lucide-react";

export default async function Todo() {
  const todos = await getTodos();

  return (
    <div className="min-h-screen bg-[#f8fafc] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-black text-slate-800 mb-2">My Tasks</h1>
          <p className="text-slate-500">Идоракунии корҳои рӯзонаи Mo </p>
        </div>

        <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-100 mb-8">
          <form action={addTodo} className="flex gap-2">
            <input 
              name="title" 
              placeholder="Чиро иҷро кардан лозим?..." 
              className="flex-1 bg-transparent px-4 py-3 outline-none text-slate-700 placeholder:text-slate-400"
            />
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl transition-all flex items-center gap-2 font-bold shadow-md shadow-indigo-100">
              <Plus size={20} />
              <span className="hidden sm:inline">Add Task</span>
            </button>
          </form>
        </div>

        <div className="space-y-4">
          {todos.length > 0 ? (
            todos.map((todo: any) => (
              <div 
                key={todo.id} 
                className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <form action={toggleTodo}>
                      <input type="hidden" name="id" value={todo.id} />
                      <input type="hidden" name="name" value={String(todo.completed)} />
                      <button className={`transition-colors ${todo.completed ? 'text-green-500' : 'text-slate-300 hover:text-indigo-400'}`}>
                        {todo.completed ? <CheckCircle size={28} fill="currentColor" className="text-white bg-green-500 rounded-full" /> : <Circle size={28} />}
                      </button>
                    </form>

                    <span className={`text-lg font-semibold transition-all ${todo.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                      {todo.title}
                    </span>
                  </div>

                  <form action={deleteTodo}>
                    <input type="hidden" name="id" value={todo.id} />
                    <button className="text-slate-300 hover:text-red-500 p-2 transition-colors">
                      <Trash2 size={20} />
                    </button>
                  </form>
                </div>

                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl">
                  <form action={editTodo} className="flex-1 flex gap-2">
                    <input type="hidden" name="id" value={todo.id} />
                    <input 
                      name="title" 
                      defaultValue={todo.title} 
                      className="flex-1 bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-sm outline-none focus:ring-2 ring-indigo-100 transition-all"
                    />
                    <button className="bg-slate-800 text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-black transition-all flex items-center gap-1">
                      <Save size={14} /> Save
                    </button>
                  </form>
                </div>
                
                {todo.image && (
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-100">
                     <img src={todo.image} alt="Task" className="object-cover w-full h-full" />
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
              <p className="text-slate-400 font-medium">Рӯйхат холӣ аст. Корҳои навро илова кунед!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}