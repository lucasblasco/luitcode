<?php
$name = $_POST['firstName']." ".$_POST['lastName'];
$from = $_POST['email'];
$message = $_POST['message'];

ini_set( 'display_errors', 1 );
error_reporting( E_ALL );
$to = "info@mrcontable.com.ar";
$subject = "Nuevo contacto desde la web";
$body = "
    Correo electronico: {$from}
    Nombre: {$name}
    Mensaje: {$message}";
$headers = "From:" . $from;
if(mail($to,$subject,$body, $headers)) {
    echo true;
} else {
    echo false;
}
?>
