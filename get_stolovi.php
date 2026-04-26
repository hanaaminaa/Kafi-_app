<?php
include 'db.php';
$result = $conn->query("SELECT * FROM stolovi");
$stolovi = [];
while($row = $result->fetch_assoc()) { $stolovi[] = $row; }
echo json_encode($stolovi);
?>