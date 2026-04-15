# Profile Intelligence Service

The Profile Intelligence Service is a robust RESTful API that enriches user profiles using external intelligence providers. It aggregates demographic data based on a user's name, including predicted gender, age, and nationality.

## 🚀 Features

- **Profile Enrichment**: Automatically fetches data from Genderize, Agify, and Nationalize APIs.
- **Intelligent Classification**: Categorizes age into groups (child, teenager, adult, senior).
- **Idempotency**: Prevents duplicate profile creation for the same name.
- **Full CRUD**: Support for creating, retrieving, filtering, and deleting profiles.
- **UUID v7**: Uses the latest UUID v7 standard for time-sortable unique identifiers.
- **Data Persistence**: Stores structured profile data in a local SQLite database.

## 🛠️ Technologies

- **Node.js** (v22+)
- **Express.js** (Web Framework)
- **Sequelize** (ORM)
- **SQLite** (Database)
- **UUID v7** (ID Generation)

## 📥 Getting Started

### Prerequisites

- Node.js installed on your machine.
- `npm` for dependency management.

### Installation

1. Clone the repository or navigate to the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set your environment variables (optional, defaults provided):
   ```bash
   PORT=3000
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

## 📡 API Documentation

### Create/Retrieve Profile
- **Endpoint**: `POST /api/profiles`
- **Body**: `{ "name": "ella" }`
- **Behavior**: Enriches the name via external APIs. If the name already exists, returns the existing record.

### Get All Profiles
- **Endpoint**: `GET /api/profiles`
- **Query Params**: `gender`, `country_id`, `age_group` (optional filters).

### Get Profile by ID
- **Endpoint**: `GET /api/profiles/:id`

### Delete Profile
- **Endpoint**: `DELETE /api/profiles/:id`

## ⚠️ Error Handling

| Status Code | Description |
| :--- | :--- |
| **400** | Bad Request (Missing or empty name) |
| **404** | Not Found (Profile does not exist) |
| **422** | Unprocessable Entity (Invalid type for name) |
| **502** | Upstream Error (External API returned invalid data) |

## 📜 License

This project is licensed under the ISC License.
