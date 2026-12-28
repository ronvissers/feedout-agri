<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Alleen POST toegestaan.']);
    exit;
}

$name = $_POST['name'] ?? '';
$bedrijf = $_POST['bedrijf'] ?? '';
$email = $_POST['email'] ?? '';
$phone = $_POST['phone'] ?? '';
$subject = $_POST['subject'] ?? '';
$message = $_POST['message'] ?? '';

if (empty($name) || empty($email) || empty($message)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Naam, e-mail en bericht zijn verplicht.']);
    exit;
}

$to = 'info@feedoutagri.nl';
$headers = "From: $name <$email>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$fullMessage = "Nieuw contactformulier bericht van feedoutagri.nl\n\n";
$fullMessage .= "Naam: $name\n";
$fullMessage .= "Bedrijf: $bedrijf\n";
$fullMessage .= "E-mail: $email\n";
$fullMessage .= "Telefoon: $phone\n";
$fullMessage .= "Onderwerp: $subject\n\n";
$fullMessage .= "Bericht:\n$message\n";

if (mail($to, "Contactformulier: $subject", $fullMessage, $headers)) {
    echo json_encode(['success' => true, 'message' => 'Bericht verzonden!']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Er ging iets mis. Probeer opnieuw.']);
}
