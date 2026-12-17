# Email (SMTP)

Envoyez des emails depuis Gladys Assistant avec n’importe quel serveur SMTP.

## Configuration

1. Renseignez le serveur, le port, le chiffrement, l’identifiant et le mot de passe.
2. Pour Gmail : `smtp.gmail.com`, port 587, STARTTLS, avec un **mot de passe d’application** (la validation en deux étapes doit être activée).
3. Cliquez sur « Envoyer un email de test ».
4. Chaque utilisateur saisit son adresse dans « Mon compte ».

## Utilisation dans les scènes

- L’action « Envoyer un message » envoie un email à l’utilisateur choisi.
- L’action « Envoyer un email » permet de choisir le destinataire, l’objet et le texte.

## Dépannage

Vérifiez le port et le chiffrement, puis consultez les logs de l’intégration.
