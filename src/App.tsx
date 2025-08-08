import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import DlpOverview from './pages/DlpOverview'
import RuleConfiguration from './pages/RuleConfiguration'
import EventCenter from './pages/EventCenter'

import RiskInsight from './pages/RiskInsight'
import PolicyCenter from './pages/policycenter'
import ApplicationPolicyConfig from './pages/ApplicationPolicyConfig'
import FileOutboundPolicyCreate from './pages/FileOutboundPolicyCreate'
import PolicyCreatePage from './pages/PolicyCreatePage'
import FigmaAutoConfig from './pages/FigmaAutoConfig'

// import FigmaStudio from './pages/FigmaStudio'; // Removed as requested
// Figma MCP modules hidden as requested
// import FigmaIntegration from './pages/FigmaIntegration'
// import FigmaDiagnostic from './pages/FigmaDiagnostic'
// import FigmaMCP from './pages/FigmaMCP'
// import FigmaTokenConfig from './pages/FigmaTokenConfig'
// import FigmaUrlTest from './components/FigmaUrlTest'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dlp-overview" element={<DlpOverview />} />
          <Route path="/rule-config" element={<RuleConfiguration />} />
          <Route path="/event-center" element={<EventCenter />} />

          <Route path="/risk-insight" element={<RiskInsight />} />
          <Route path="/policy-center" element={<PolicyCenter />} />
          <Route path="/application-policy-config" element={<ApplicationPolicyConfig />} />
          <Route path="/file-outbound-policy/create" element={<FileOutboundPolicyCreate />} />
          <Route path="/policy/create" element={<PolicyCreatePage />} />
          <Route path="/figma-auto-config" element={<FigmaAutoConfig />} />

          {/* <Route path="/figma-studio" element={<FigmaStudio />} /> */}
          {/* Figma MCP routes hidden as requested */}
          {/* <Route path="/figma-integration" element={<FigmaIntegration />} /> */}
          {/* <Route path="/figma-diagnostic" element={<FigmaDiagnostic />} /> */}
          {/* <Route path="/figma-mcp" element={<FigmaMCP />} /> */}
          {/* <Route path="/figma-token-config" element={<FigmaTokenConfig />} /> */}
          {/* <Route path="/figma-url-test" element={<FigmaUrlTest />} /> */}
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
