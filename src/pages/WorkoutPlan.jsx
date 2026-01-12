import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const WorkoutPlan = () => {
    const [planName, setPlanName] = useState('My God-Tier Plan');
    const [workoutDays, setWorkoutDays] = useState([
        {
            id: Date.now(),
            day: 'Monday',
            exercises: [{ id: Date.now() + 1, name: '', sets: '', reps: '', weight: '' }]
        }
    ]);

    const addDay = () => {
        setWorkoutDays([
            ...workoutDays,
            {
                id: Date.now(),
                day: 'New Day',
                exercises: [{ id: Date.now() + 1, name: '', sets: '', reps: '', weight: '' }]
            }
        ]);
    };

    const removeDay = (dayId) => {
        setWorkoutDays(workoutDays.filter((d) => d.id !== dayId));
    };

    const addExercise = (dayId) => {
        setWorkoutDays(
            workoutDays.map((d) => {
                if (d.id === dayId) {
                    return {
                        ...d,
                        exercises: [
                            ...d.exercises,
                            { id: Date.now(), name: '', sets: '', reps: '', weight: '' }
                        ]
                    };
                }
                return d;
            })
        );
    };

    const removeExercise = (dayId, exerciseId) => {
        setWorkoutDays(
            workoutDays.map((d) => {
                if (d.id === dayId) {
                    return {
                        ...d,
                        exercises: d.exercises.filter((e) => e.id !== exerciseId)
                    };
                }
                return d;
            })
        );
    };

    const updateExercise = (dayId, exerciseId, field, value) => {
        setWorkoutDays(
            workoutDays.map((d) => {
                if (d.id === dayId) {
                    return {
                        ...d,
                        exercises: d.exercises.map((e) => {
                            if (e.id === exerciseId) {
                                return { ...e, [field]: value };
                            }
                            return e;
                        })
                    };
                }
                return d;
            })
        );
    };

    const updateDayName = (dayId, name) => {
        setWorkoutDays(
            workoutDays.map((d) => (d.id === dayId ? { ...d, day: name } : d))
        );
    };

    const savePlan = () => {
        const fullPlan = {
            name: planName,
            days: workoutDays,
            createdAt: new Date().toISOString()
        };
        localStorage.setItem('zeus_workout_plan', JSON.stringify(fullPlan));
        alert('Workout plan saved to the vault of Olympus!');
    };

    return (
        <div className="min-h-screen bg-[#0a0f1d] text-white selection:bg-blue-500/30 pb-20">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-[#0d1425]/80 backdrop-blur-xl border-b border-white/5 py-4 px-6 sm:px-12 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link to="/">
                        <img src="/logo.png" alt="Zeus Helper" className="w-10 h-10 object-contain" />
                    </Link>
                    <div className="hidden sm:block">
                        <h1 className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                            ZEUS HELPER
                        </h1>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={savePlan}
                        className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-2 px-6 rounded-full shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all duration-200 text-sm"
                    >
                        Save Plan
                    </button>
                </div>
            </header>

            <main className="max-w-5xl mx-auto mt-10 px-6 sm:px-12">
                {/* Title Section */}
                <div className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <input
                        type="text"
                        value={planName}
                        onChange={(e) => setPlanName(e.target.value)}
                        className="bg-transparent text-4xl sm:text-5xl font-black tracking-tight text-white border-none focus:outline-none focus:ring-0 w-full mb-4"
                        placeholder="Plan Name"
                    />
                    <p className="text-gray-400 text-lg">Define your legendary routine. Add days, exercises, and target stats.</p>
                </div>

                {/* Days Grid */}
                <div className="space-y-8">
                    {workoutDays.map((day, dayIndex) => (
                        <div
                            key={day.id}
                            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-500"
                            style={{ animationDelay: `${dayIndex * 100}ms` }}
                        >
                            <div className="flex items-center justify-between mb-8">
                                <input
                                    type="text"
                                    value={day.day}
                                    onChange={(e) => updateDayName(day.id, e.target.value)}
                                    className="bg-transparent text-2xl font-bold text-blue-400 border-none focus:outline-none focus:ring-0 w-1/2"
                                />
                                <button
                                    onClick={() => removeDay(day.id)}
                                    className="text-gray-500 hover:text-red-400 transition-colors p-2"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div className="hidden sm:grid grid-cols-12 gap-4 text-xs font-bold text-gray-500 uppercase tracking-widest px-4 mb-2">
                                    <div className="col-span-5">Exercise Name</div>
                                    <div className="col-span-2">Sets</div>
                                    <div className="col-span-2">Reps</div>
                                    <div className="col-span-2">Weight (kg)</div>
                                    <div className="col-span-1"></div>
                                </div>

                                {day.exercises.map((exercise) => (
                                    <div key={exercise.id} className="grid grid-cols-1 sm:grid-cols-12 gap-4 bg-[#0d1425]/40 border border-white/5 rounded-2xl p-4 transition-all hover:border-white/10 group">
                                        <div className="col-span-1 sm:col-span-5">
                                            <label className="sm:hidden block text-[10px] font-bold text-gray-500 mb-1">EXERCISE</label>
                                            <input
                                                type="text"
                                                value={exercise.name}
                                                onChange={(e) => updateExercise(day.id, exercise.id, 'name', e.target.value)}
                                                placeholder="e.g. Overhead Press"
                                                className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-white placeholder-gray-600"
                                            />
                                        </div>
                                        <div className="col-span-1 sm:col-span-2">
                                            <label className="sm:hidden block text-[10px] font-bold text-gray-500 mb-1">SETS</label>
                                            <input
                                                type="number"
                                                value={exercise.sets}
                                                onChange={(e) => updateExercise(day.id, exercise.id, 'sets', e.target.value)}
                                                placeholder="0"
                                                className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-white placeholder-gray-600 sm:text-center"
                                            />
                                        </div>
                                        <div className="col-span-1 sm:col-span-2">
                                            <label className="sm:hidden block text-[10px] font-bold text-gray-500 mb-1">REPS</label>
                                            <input
                                                type="number"
                                                value={exercise.reps}
                                                onChange={(e) => updateExercise(day.id, exercise.id, 'reps', e.target.value)}
                                                placeholder="0"
                                                className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-white placeholder-gray-600 sm:text-center"
                                            />
                                        </div>
                                        <div className="col-span-1 sm:col-span-2">
                                            <label className="sm:hidden block text-[10px] font-bold text-gray-500 mb-1">WEIGHT</label>
                                            <input
                                                type="number"
                                                value={exercise.weight}
                                                onChange={(e) => updateExercise(day.id, exercise.id, 'weight', e.target.value)}
                                                placeholder="0"
                                                className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-white placeholder-gray-600 sm:text-center"
                                            />
                                        </div>
                                        <div className="col-span-1 sm:col-span-1 flex items-center justify-end">
                                            <button
                                                onClick={() => removeExercise(day.id, exercise.id)}
                                                className="text-gray-600 hover:text-red-400 transition-colors p-2 opacity-0 group-hover:opacity-100"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => addExercise(day.id)}
                                className="mt-6 flex items-center gap-2 text-blue-400 hover:text-blue-300 font-bold transition-colors py-2 px-4 rounded-xl hover:bg-blue-500/10 w-fit"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                Add Exercise
                            </button>
                        </div>
                    ))}

                    {/* Add Day Button */}
                    <button
                        onClick={addDay}
                        className="w-full py-8 border-2 border-dashed border-white/10 rounded-3xl text-gray-500 hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all duration-300 font-bold flex flex-col items-center justify-center gap-3"
                    >
                        <div className="p-3 bg-white/5 rounded-full">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                        </div>
                        Add Training Day
                    </button>
                </div>
            </main>

            {/* Floating Action Button (Mobile Only) */}
            <div className="fixed bottom-8 right-8 sm:hidden">
                <button
                    onClick={savePlan}
                    className="bg-blue-600 p-4 rounded-full shadow-2xl shadow-blue-500/50 active:scale-90 transition-all"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default WorkoutPlan;
