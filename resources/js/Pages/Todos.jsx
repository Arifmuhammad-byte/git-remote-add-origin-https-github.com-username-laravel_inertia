import { useForm } from '@inertiajs/react';
import MainLayout from '../Layouts/AdminLayout';

export default function Todos({ todos }) {

    const { data, setData, post, processing, reset } = useForm({
        title: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        post('/todos', {
            onSuccess: () => reset()
        });
    };

    
    return (
        <div className="max-w-xl mx-auto">

            {/* Title */}
            <h1 className="text-3xl font-bold text-blue-600 mb-6 text-center">
                📝 Todo List
            </h1>

            {/* Form */}
            <form 
                onSubmit={handleSubmit}
                className="flex gap-2 mb-6"
            >

                <input
                    type="text"
                    value={data.title}
                    onChange={(e) => setData('title', e.target.value)}
                    placeholder="Tambahkan todo..."
                    className="flex-1 border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                />

                <button
                    disabled={processing}
                    className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:bg-gray-400"
                >
                    {processing ? 'Saving...' : 'Add'}
                </button>

            </form>

            {/* List */}
            <div className="bg-white shadow-md rounded-lg overflow-hidden">

                {todos.length === 0 ? (
                    <p className="p-4 text-gray-500 text-center">
                        Belum ada todo
                    </p>
                ) : (

                    <ul>

                        {todos.map(todo => (

                            <li 
                                key={todo.id} 
                                className="px-4 py-3 border-b last:border-b-0 hover:bg-gray-50 transition"
                            >
                                {todo.title}
                            </li>

                        ))}

                    </ul>

                )}

            </div>

        </div>
    );
}


Todos.layout = page => <MainLayout children={page} />;