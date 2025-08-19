<?php
// ----------------------------
// Error logging (do not break JSON output)
// ----------------------------
error_reporting(E_ALL);
ini_set('display_errors', 0); // hide errors from response
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/php_error.log'); // log errors here

header("Content-Type: application/json; charset=UTF-8");

// ✅ Change this to your email address (future use)
$to = "your-email@example.com";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    // ✅ Sanitize inputs
    $name    = htmlspecialchars(trim($_POST["name"] ?? ""), ENT_QUOTES, 'UTF-8');
    $email   = filter_var(trim($_POST["email"] ?? ""), FILTER_SANITIZE_EMAIL);
    $phone   = preg_replace("/[^0-9]/", "", $_POST["phone"] ?? "");
    $message = htmlspecialchars(trim($_POST["message"] ?? ""), ENT_QUOTES, 'UTF-8');
    $otp     = trim($_POST["otp"] ?? "");

    // ✅ Required fields check
    if (empty($name) || empty($email) || empty($phone) || empty($message) || empty($otp)) {
        echo json_encode(["status" => "error", "message" => "All fields including OTP are required."]);
        exit;
    }

    // ✅ Email validation
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(["status" => "error", "message" => "Invalid email address."]);
        exit;
    }

    // ✅ Phone validation (10-digit Indian number starting with 6-9)
    if (!preg_match("/^[6-9]\d{9}$/", $phone)) {
        echo json_encode(["status" => "error", "message" => "Invalid phone number. Must be 10 digits starting with 6-9."]);
        exit;
    }

    // ✅ OTP validation (demo only)
    if ($otp !== "123456") {
        echo json_encode(["status" => "error", "message" => "Invalid OTP. Please enter the correct code."]);
        exit;
    }

    // ✅ Prevent header injection
    if (preg_match("/[\r\n]/", $name) || preg_match("/[\r\n]/", $email)) {
        echo json_encode(["status" => "error", "message" => "Invalid input detected."]);
        exit;
    }

    // ✅ Save locally (instead of sending email on localhost)
    $subject = "New Contact Form Submission - EcoHomes Realty";
    $body = "Name: {$name}\nEmail: {$email}\nPhone: {$phone}\nMessage: {$message}\n";

    $logFile = __DIR__ . "/contact_test.log";
    file_put_contents($logFile, "----\n" . date("Y-m-d H:i:s") . "\n" . $body . "\n", FILE_APPEND);

    echo json_encode([
        "status" => "success",
        "message" => "✅ Your message has been saved locally (mail disabled on localhost)."
    ]);
    exit;
}

// ❌ Invalid request method
http_response_code(405);
echo json_encode(["status" => "error", "message" => "Invalid request method."]);
exit;
