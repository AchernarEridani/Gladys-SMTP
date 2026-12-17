# SMTP

Envoyez des emails depuis Gladys Assistant avec n’importe quel serveur SMTP.

## Configuration

1. Renseignez le serveur, le chiffrement, le port, l’identifiant et le mot de passe.
2. Gmail : `smtp.gmail.com`, STARTTLS, port 587, avec un **mot de passe d’application** (validation en deux étapes requise).
3. Cliquez sur « Envoyer un email de test ».
4. Chaque utilisateur saisit son adresse email dans ses réglages de l’intégration.

## Utilisation

- Les messages Gladys destinés à un utilisateur lui sont envoyés par email, avec leur image.
- L’action de scène « Envoyer un email » envoie l’objet et le message choisis. Séparez plusieurs destinataires par des virgules.

## Dépannage

Vérifiez que le port correspond au chiffrement (587 : STARTTLS, 465 : SSL/TLS), puis consultez les logs de l’intégration.
Avec un serveur très lent, Gladys peut signaler un échec alors que l’email est bien envoyé.
