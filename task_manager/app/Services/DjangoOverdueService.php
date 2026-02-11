<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class DjangoOverdueService
{
    public function validate($task, $newStatus, $role)
    {
        $response = Http::post(
            config('services.django.url') . '/validate-task/',
            [
                'due_date' => $task->due_date,
                'current_status' => $task->status,
                'new_status' => $newStatus,
                'role' => $role,
            ]
        );

        return $response->json();
    }
}
