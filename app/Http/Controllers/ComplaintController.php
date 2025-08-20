<?php

namespace App\Http\Controllers;

use App\Models\Complaint;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ComplaintController extends Controller
{
    public function index()
    {
        $data = [
            'title' => 'All complainsts',
            'complaints' => Complaint::all(),
        ];

        return Inertia::render('complaint/index', $data);
    }

    public function Create()
    {
        $data = [
            'title' => 'Create complainst',
        ];

        return Inertia::render('complaint/create', $data);
    }
}
