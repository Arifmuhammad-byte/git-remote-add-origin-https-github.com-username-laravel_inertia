<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TodoController;
use App\Http\Controllers\AuthController;

/*
|--------------------------------------------------------------------------
| AUTH
|--------------------------------------------------------------------------
*/

Route::get('/', [AuthController::class, 'loginPage'])
->name('login');

Route::post('/login', [AuthController::class, 'login']);

Route::post('/logout', [AuthController::class, 'logout']);

Route::get('/dashboard', [AuthController::class, 'dashboard'])
    ->middleware('auth');


/*
|--------------------------------------------------------------------------
| TODOS
|--------------------------------------------------------------------------
*/

Route::get('/todos', [TodoController::class, 'index']);

Route::post('/todos', [TodoController::class, 'store']);