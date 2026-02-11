<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'description', 'created_by'];

    // 🔴 THIS METHOD MUST EXIST
    public function tasks()
    {
        return $this->hasMany(Task::class);
    }
}
