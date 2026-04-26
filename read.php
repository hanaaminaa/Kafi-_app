<?php
include 'db.php';
$result = $conn->query("SELECT * FROM artikli");
$artikli = [];
while($row = $result->fetch_assoc()) { $artikli[] = $row; }
echo json_encode($artikli);
?>