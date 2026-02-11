<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\TaskController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
| These routes are loaded by RouteServiceProvider and prefixed with /api
| URL example: http://127.0.0.1:8000/api/login
|--------------------------------------------------------------------------
*/

/*
|--------------------------------------------------------------------------
| Public Routes (NO AUTH)
|--------------------------------------------------------------------------
*/
Route::post('/login', [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| Protected Routes (AUTH REQUIRED)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {

    // Logged-in user info
    Route::get('/me', function (Request $request) {
        return response()->json($request->user());
    });

    // Projects
    Route::get('/projects', [ProjectController::class, 'index']);
    Route::post('/projects', [ProjectController::class, 'store']); // admin only
    Route::get('/projects/{project}', [ProjectController::class, 'show']);
    Route::get('/projects/{project}/tasks', [ProjectController::class, 'tasks']);

    // Tasks
    Route::post('/tasks', [TaskController::class, 'store']); // admin only
    Route::put('/tasks/{task}/status', [TaskController::class, 'updateStatus']);

    // Logout
    Route::post('/logout', [AuthController::class, 'logout']);
});
