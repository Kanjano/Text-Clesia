# Documentazione Progetto: Text-Clesia

## Panoramica
**Text-Clesia** è una piattaforma web innovativa progettata per digitalizzare il processo di richiesta ed emissione di certificati ecclesiastici. L'obiettivo è permettere ai fedeli di richiedere documenti (es. certificato di battesimo, cresima) senza doversi recare fisicamente in diocesi, garantendo al contempo la validità legale e canonica attraverso un processo di vidimazione digitale da parte delle autorità ecclesiastiche.

## Architettura del Sistema
Il sistema è basato su un'architettura a **Microservizi** per garantire scalabilità, modularità e manutenibilità.

### Backend
- **Tecnologia**: Java Spring Boot
- **Struttura**:
    - **API Gateway**: Punto di ingresso unico per le richieste frontend. Gestisce il routing verso i microservizi.
    - **Service Discovery (Eureka)**: Permette ai microservizi di trovarsi dinamicamente.
    - **Auth Service**: Gestione autenticazione (OAuth2/JWT) e autorizzazione. Integrazione con Social Login (Google, Facebook).
    - **User Service**: Gestione profili utente, anagrafica fedeli e registro diocesi.
    - **Document Service**: Core del business. Gestisce le richieste, la generazione dei PDF e l'archiviazione.
    - **Notification Service**: Gestione invio email (notifiche a diocesi e utenti).

### Frontend
- **Tecnologia**: Angular (Framework SPA)
- **Caratteristiche**:
    - Dashboard utente intuitiva.
    - Wizard per la richiesta documenti.
    - Pannello di gestione per le Diocesi (vidimazione).
    - Design responsivo e accessibile.

### Database
- **Tecnologia**: Oracle Database
- **Schema**:
    - `USERS`: Dati anagrafici, credenziali, ruolo (FEDELE, DIOCESI, ADMIN).
    - `DIOCESES`: Anagrafica diocesi.
    - `REQUESTS`: Stato della richiesta (PENDING, APPROVED, REJECTED), timestamp, riferimenti.
    - `DOCUMENTS`: Metadati dei documenti generati.

## Flusso Funzionale (Use Case: Richiesta Certificato)
1. **Login/Registrazione**: L'utente accede. Se primo accesso, completa il profilo (Nome, Cognome, CF, Diocesi di appartenenza).
2. **Dashboard**: L'utente visualizza "Richiedi Documento".
3. **Richiesta**: L'utente seleziona il tipo di certificato.
4. **Processing (Backend)**:
    - Il sistema crea un record `REQUEST` in stato `PENDING`.
    - Viene generata una bozza del documento (PDF da Template XML).
    - **Notification Service** invia una mail alla PEC/Mail della Diocesi competente.
5. **Vidimazione (Diocesi)**:
    - Il prete/cancelliere accede al portale dedicato.
    - Visualizza la richiesta pendente e il documento bozza.
    - Appone la "Firma/Vidimazione" (digitale o conferma logica).
6. **Rilascio**:
    - Lo stato passa a `SUCCESS`.
    - Il PDF definitivo (con timbro/firma digitale) viene reso disponibile all'utente.
    - L'utente riceve notifica di completamento.

## Specifiche Tecniche Dettagliate
### Generazione PDF
La generazione dei certificati avviene tramite parsing di template XML. Questo permette di definire layout standard per i vari tipi di certificati (Battesimo, Cresima, Matrimonio) che possono essere facilmente aggiornati senza ricompilare il codice.

### Sicurezza
- **Autenticazione**: JSON Web Token (JWT).
- **GDPR**: I dati sensibili sono protetti. L'accesso ai dati è strettamente controllato in base ai ruoli.

## Piano di Sviluppo (Roadmap)
1.  **Fase 1 (MVP)**: Setup infrastruttura, Autenticazione Base, Richiesta Semplice (Mock PDF), DB Schema.
2.  **Fase 2**: Integrazione Social Login completa, Generazione PDF avanzata da XML, Mail reali.
3.  **Fase 3**: Pannello Diocesi completo, Firma Digitale, Integrazione Pagamenti (se previsti per bolli/segreteria).

---
*Progetto creato il: 15/01/2026*
