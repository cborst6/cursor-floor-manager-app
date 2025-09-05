# Accounts Demo

Simple static page to browse and manage accounts using cards. Includes add-account form and CSV upload.

## Run

Open `index.html` in a browser. No server required.

## Features

- Card list of accounts (10 sample records)
- Add account via form with required fields
- Import accounts via CSV (client-side parsing)

## CSV Format

- Required headers: `account_name,dba,primary_contact,hq_location`
- Example row (note quoting for commas):

```
"Acme Corporation","Acme Co.","Jane Doe","Austin, TX"
```

Tip: Save your file as UTF-8 CSV. Blank rows are skipped. Rows missing required fields are ignored.

# Territory Manager - Retail Floor Management Application

A comprehensive web application designed for territory managers to efficiently manage retailer accounts, stores, floor slots, and conduct floor walk audits.

## 🎯 Features

### Core Management
- **User Management**: Manage territory managers and team members
- **Account Management**: Organize retailer, distributor, and wholesaler accounts
- **Store Management**: Track store locations with detailed information
- **Floor Slot Management**: Configure product display areas and collections
- **Product Management**: Organize products into groups and collections

### Floor Walk & Auditing
- **Interactive Floor Walks**: Step-by-step process for conducting store visits
- **Real-time Auditing**: Track product presence and status during visits
- **Visit Reports**: Comprehensive reports with statistics and action items
- **Historical Data**: Track visit history and compliance over time

### Business Intelligence
- **Dashboard Analytics**: Overview of territory performance
- **Compliance Tracking**: Monitor floor slot and product compliance
- **Visit Scheduling**: Track overdue visits and schedule follow-ups
- **Action Item Management**: Create and track follow-up tasks

## 🏗️ Architecture

### Frontend
- **React 18** with TypeScript for type safety
- **Tailwind CSS** for modern, responsive design
- **React Router** for navigation and routing
- **Lucide React** for consistent iconography
- **Context API** for state management

### Data Structure
```
Users → Accounts → Stores → Floor Slots → Products
  ↓         ↓        ↓         ↓          ↓
Territories  Contacts  Visits  Audits  Collections
```

### Key Components
- **Layout**: Responsive sidebar navigation
- **Dashboard**: Overview and quick actions
- **Accounts**: Retailer account management
- **Stores**: Store location management
- **Floor Slots**: Product display area configuration
- **Floor Walk**: Interactive visit workflow
- **Visit Report**: Comprehensive visit documentation

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd territory-manager-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## 📱 Usage

### 1. Dashboard Overview
- View territory statistics and recent activity
- Quick access to common actions
- Monitor visit schedules and compliance

### 2. Account Management
- Create and manage retailer accounts
- Add contact information and priority levels
- Track account types and special programs

### 3. Store Setup
- Register store locations under accounts
- Configure floor notes and special programs
- Set up manager contacts and store details

### 4. Floor Slot Configuration
- Define product display areas
- Assign product groups and collections
- Set slot locations and status

### 5. Conducting Floor Walks
- **Step 1: Overview**: Review store information and floor slots
- **Step 2: Floor Walk**: Audit each slot and product presence
- **Step 3: Summary**: Document findings and action items

### 6. Visit Reports
- Comprehensive audit results
- Compliance statistics
- Action item tracking
- Export and sharing capabilities

## 🔧 Configuration

### Tailwind CSS
The application uses Tailwind CSS with custom color schemes:
- Primary: Blue tones for main actions
- Accent: Orange tones for highlights
- Status colors: Green (success), Yellow (warning), Red (error)

### TypeScript
Strict TypeScript configuration ensures type safety across the application.

## 📊 Data Models

### User
```typescript
interface User {
  id: string
  name: string
  email: string
  role: 'territory_manager' | 'admin' | 'viewer'
  territory: string
  createdAt: Date
}
```

### Account
```typescript
interface Account {
  id: string
  name: string
  type: 'retailer' | 'distributor' | 'wholesaler'
  address: string
  city: string
  state: string
  zipCode: string
  phone: string
  website: string
  contacts: Contact[]
  priority: 'high' | 'medium' | 'low'
  createdAt: Date
}
```

### Store
```typescript
interface Store {
  id: string
  name: string
  accountId: string
  address: string
  city: string
  state: string
  zipCode: string
  phone: string
  manager: string
  floorNotes: string
  keyNotes: string
  specialPrograms: string[]
  createdAt: Date
}
```

### Floor Slot
```typescript
interface FloorSlot {
  id: string
  storeId: string
  groupId: string
  location: string
  status: 'active' | 'inactive' | 'planned'
  products: Product[]
  notes: string
  lastAudit: Date
}
```

### Visit
```typescript
interface Visit {
  id: string
  storeId: string
  userId: string
  date: Date
  summary: string
  actionItems: string
  floorWalkResult: FloorWalkResult
}
```

## 🎨 UI/UX Features

### Responsive Design
- Mobile-first approach
- Collapsible sidebar navigation
- Touch-friendly interface

### Visual Feedback
- Status indicators with color coding
- Progress tracking for multi-step processes
- Interactive elements with hover states

### Accessibility
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly

## 🔮 Future Enhancements

### Planned Features
- **Mobile App**: Native iOS/Android applications
- **Offline Support**: Work without internet connection
- **Photo Integration**: Capture floor photos during visits
- **GPS Tracking**: Location verification for visits
- **Integration APIs**: Connect with CRM and ERP systems
- **Advanced Analytics**: Business intelligence dashboards
- **Automated Reporting**: Scheduled report generation
- **Team Collaboration**: Multi-user visit coordination

### Technical Improvements
- **Backend API**: Node.js/Express server
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT-based user authentication
- **Real-time Updates**: WebSocket integration
- **File Uploads**: Image and document management
- **Search & Filtering**: Advanced data querying

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by real-world territory management needs
- Designed for optimal user experience and productivity
