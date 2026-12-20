<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class livre extends Model
{
    use HasFactory;
    protected $table="livres";
    protected $fillable=["titre","auteur","prix","quantite",];
    protected $casts = [
        'prix' => 'decimal:2',
        'quantite' => 'integer',
    ];
    public $timestamps=true;

}
