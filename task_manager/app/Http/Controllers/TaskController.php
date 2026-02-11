<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Task;
use App\Models\User;
use App\Services\DjangoOverdueService;
use Illuminate\Support\Facades\Hash;

class TaskController extends Controller
{
    public function store(Request $request)
    {
        $user = auth()->user();

        if (!$user || strtolower($user->role) !== 'admin') {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'project_id' => 'required|exists:projects,id',
            'assigned_to' => 'required|exists:users,id',
            'priority' => 'required|in:LOW,MEDIUM,HIGH',
            'due_date' => 'required|date'
        ]);

        $task = Task::create($validated);

        return response()->json([
            'message' => 'Task created successfully',
            'task' => $task
        ], 201);
    }

    public function updateStatus(Request $request, Task $task)
    {
        $user = auth()->user();

        if ($user->role === 'USER' && $task->assigned_to !== $user->id) {
            return response()->json(['message'=>'Forbidden'],403);
        }

        $django = app(DjangoOverdueService::class)
            ->validate($task, $request->status, $user->role);

        if (!$django['allowed']) {
            return response()->json(['message'=>$django['reason']],403);
        }

        $task->status = $request->status;
        $task->save();

        return response()->json($task);
    }
}
