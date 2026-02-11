<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Project;

class ProjectController extends Controller
{
    public function index()
    {
        // return "success";
        $user = auth()->user();
        // return $user;

        if (!$user) {
            return response()->json([
                'message' => 'Unauthenticated'
            ], 401);
        }

        if ($user->role === 'admin') {
            return Project::with('tasks')->get();
        }

        return Project::whereHas('tasks', function ($q) use ($user) {
            $q->where('assigned_to', $user->id);
        })->with('tasks')->get();
    }

    public function store(Request $request)
    {
        $user = auth()->user();

        if (!$user || strtolower($user->role) !== 'admin') {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string'
        ]);

        $validated['created_by'] = $user->id;
        $project = Project::create($validated);

        return response()->json([
            'message' => 'Project created successfully',
            'project' => $project
        ], 201);
    }

    /**
     * GET /api/projects/{project}
     * Admin → any project
     * User  → only if assigned to at least one task
     */
    public function show(Project $project)
    {
        $user = auth()->user();

        if (!$user) {
            return response()->json(['message' => 'Unauthenticated'], 401);
        }

        if (strtolower($user->role) === 'admin') {
            return response()->json(
                $project->load('tasks')
            );
        }

        // Check if user is assigned to this project
        $hasAccess = $project->tasks()
            ->where('assigned_to', $user->id)
            ->exists();

        if (!$hasAccess) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        return response()->json(
            $project->load('tasks')
        );
    }

    /**
     * GET /api/projects/{project}/tasks
     * Admin → all tasks
     * User  → only assigned tasks
     */
    public function tasks(Project $project)
    {
        $user = auth()->user();

        if (!$user) {
            return response()->json(['message' => 'Unauthenticated'], 401);
        }

        if (strtolower($user->role) === 'admin') {
            return response()->json(
                $project->tasks()->get()
            );
        }

        return response()->json(
            $project->tasks()
                ->where('assigned_to', $user->id)
                ->get()
        );
    }
}
