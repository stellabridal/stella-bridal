<?php
if($_SERVER['REQUEST_METHOD']==='POST'){
  $name=$_POST['name'];
  $email=$_POST['email'];
  $message=$_POST['message'];
  mail("stellabridal@email.com","New Contact Message","From: $name <$email>\n$message");
}
include 'index.html';
?>