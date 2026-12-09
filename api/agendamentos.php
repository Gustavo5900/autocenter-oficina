<?php
header("Content-Type: application/json; charset=UTF-8");

$supabaseUrl = "https://ggaoqflxmkmjmytxummx.supabase.co";
$supabaseKey = "sb_publishable_5My3ZSnSOG4ji3VpYf9Eng_h0ltVfBE";

$endpoint = $supabaseUrl . "/rest/v1/agendamentos";
$metodo = $_SERVER['REQUEST_METHOD'];

function chamarSupabase($url, $metodo, $key, $dados = null) {
    $ch = curl_init($url);
    $headers = [
        "apikey: " . $key,
        "Authorization: Bearer " . $key,
        "Content-Type: application/json",
        "Prefer: return=representation"
    ];

    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $metodo);
    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);

    if ($dados) {
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($dados));
    }

    $resposta = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    http_response_code($httpCode);
    return $resposta;
}

if ($metodo === 'GET') {
    echo chamarSupabase($endpoint . "?select=*&order=id.desc", "GET", $supabaseKey);
} elseif ($metodo === 'POST') {
    $input = json_decode(file_get_contents("php://input"), true);
    echo chamarSupabase($endpoint, "POST", $supabaseKey, $input);
} elseif ($metodo === 'PATCH') {
    $id = $_GET['id'] ?? '';
    $input = json_decode(file_get_contents("php://input"), true);
    echo chamarSupabase($endpoint . "?id=eq." . $id, "PATCH", $supabaseKey, $input);
}
    } elseif ($metodo === 'DELETE') {
    $id = $_GET['id'] ?? '';
    echo chamarSupabase($endpoint . "?id=eq." . $id, "DELETE", $supabaseKey);
}
?>
?>
