interface PDFReportData {
  propertyName: string;
  reportType: string;
  generatedDate: string;
  emergencyPlans: Array<{
    type: string;
    steps: number;
    lastUpdated: string;
  }>;
  vendors: Array<{
    name: string;
    category: string;
    priority: string;
    contact: string;
  }>;
  readinessChecklist: Array<{
    item: string;
    status: 'complete' | 'pending' | 'missing';
    lastChecked: string;
  }>;
}

interface EmergencyPlanData {
  name: string;
  type: string;
  steps: Array<{
    id: string;
    title: string;
    description: string;
    priority: string;
    responsibility?: string;
    estimatedTime?: string;
  }>;
}

export const generateEmergencyPlanPDF = (planData: EmergencyPlanData) => {
  console.log('Starting PDF generation for:', planData.name);
  
  try {
    // Create HTML content for PDF
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Emergency Response Plan - ${planData.name}</title>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          @media print {
            body { margin: 0; }
            .no-print { display: none !important; }
            .print-button { display: none !important; }
          }
          body { 
            font-family: Arial, sans-serif; 
            margin: 40px; 
            line-height: 1.6; 
            color: #333; 
            background: white;
          }
          .header { 
            text-align: center; 
            border-bottom: 3px solid #E62727; 
            padding: 20px 0; 
            margin-bottom: 30px; 
          }
          .header h1 { 
            color: #E62727; 
            margin: 0 0 10px 0; 
            font-size: 2.5em; 
          }
          .header h2 { 
            color: #374151; 
            margin: 0 0 20px 0; 
            font-size: 1.8em; 
          }
          .print-instructions {
            background-color: #dbeafe;
            border: 2px solid #3b82f6;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 30px;
            text-align: center;
          }
          .print-instructions h3 {
            color: #1e40af;
            margin: 0 0 10px 0;
          }
          .print-button {
            background-color: #E62727;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 6px;
            font-size: 16px;
            cursor: pointer;
            margin: 10px;
          }
          .print-button:hover {
            background-color: #b91c1c;
          }
          .section { 
            margin-bottom: 40px; 
            page-break-inside: avoid; 
          }
          .section h3 { 
            color: #E62727; 
            border-bottom: 2px solid #E62727; 
            padding-bottom: 10px; 
            margin-bottom: 20px; 
            font-size: 1.4em; 
          }
          .step { 
            margin-bottom: 25px; 
            padding: 20px; 
            border-left: 5px solid #3b82f6; 
            background-color: #f8fafc; 
            border-radius: 8px; 
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            page-break-inside: avoid;
          }
          .priority-critical { border-left-color: #E62727; background-color: #fef2f2; }
          .priority-high { border-left-color: #ea580c; background-color: #fff7ed; }
          .priority-medium { border-left-color: #ca8a04; background-color: #fefce8; }
          .priority-low { border-left-color: #059669; background-color: #f0fdf4; }
          .step-header { 
            display: flex; 
            align-items: flex-start; 
            gap: 15px; 
            margin-bottom: 15px; 
          }
          .step-number { 
            display: inline-flex; 
            align-items: center; 
            justify-content: center; 
            width: 40px; 
            height: 40px; 
            background-color: #E62727; 
            color: white; 
            border-radius: 50%; 
            font-weight: bold; 
            font-size: 1.1em; 
            flex-shrink: 0; 
          }
          .step-content { flex: 1; }
          .step-title { 
            font-size: 1.2em; 
            font-weight: bold; 
            color: #1f2937; 
            margin: 0 0 10px 0; 
          }
          .priority-badge { 
            display: inline-block; 
            padding: 6px 12px; 
            border-radius: 20px; 
            font-size: 0.8em; 
            font-weight: bold; 
            text-transform: uppercase; 
            margin-bottom: 10px; 
          }
          .priority-critical-badge { background-color: #E62727; color: white; }
          .priority-high-badge { background-color: #ea580c; color: white; }
          .priority-medium-badge { background-color: #ca8a04; color: white; }
          .priority-low-badge { background-color: #059669; color: white; }
          .step-description { 
            color: #4b5563; 
            margin: 10px 0; 
            line-height: 1.5; 
          }
          .meta-info { 
            font-size: 0.9em; 
            color: #6b7280; 
            margin-top: 15px; 
            padding-top: 15px; 
            border-top: 1px solid #e5e7eb; 
          }
          .meta-info strong { color: #374151; }
          .meta-info div { margin-bottom: 5px; }
          .contact-grid { 
            display: grid; 
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); 
            gap: 20px; 
            margin-top: 20px; 
          }
          .contact-item { 
            padding: 15px; 
            background-color: #f3f4f6; 
            border-radius: 8px; 
            border-left: 4px solid #E62727; 
          }
          .contact-item strong { 
            color: #1f2937; 
            display: block; 
            margin-bottom: 8px; 
            font-size: 1.1em; 
          }
          .footer { 
            margin-top: 50px; 
            padding-top: 30px; 
            border-top: 2px solid #e5e7eb; 
            font-size: 0.9em; 
            color: #6b7280; 
          }
          .footer h4 { color: #374151; margin-bottom: 15px; }
          .footer ul { padding-left: 20px; }
          .footer li { margin-bottom: 8px; }
        </style>
      </head>
      <body>
        <div class="print-instructions no-print">
          <h3>📄 Emergency Plan Ready for Download</h3>
          <p><strong>Click the button below to print or save as PDF:</strong></p>
          <button class="print-button" onclick="window.print()">🖨️ Print / Save as PDF</button>
          <button class="print-button" onclick="window.close()">❌ Close Window</button>
          <p style="margin-top: 15px; font-size: 14px; color: #6b7280;">
            <strong>Tip:</strong> When printing, select "Save as PDF" as your destination to create a PDF file.
          </p>
        </div>
        
        <div class="header">
          <h1>🚨 Emergency Response Plan</h1>
          <h2>${planData.name}</h2>
          <p><strong>Plan Type:</strong> ${planData.type.charAt(0).toUpperCase() + planData.type.slice(1)}</p>
          <p><strong>Generated:</strong> ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</p>
        </div>
        
        <div class="section">
          <h3>📋 Emergency Response Steps (${planData.steps.length} Total)</h3>
          ${planData.steps.map((step, index) => `
            <div class="step priority-${step.priority}">
              <div class="step-header">
                <span class="step-number">${index + 1}</span>
                <div class="step-content">
                  <h4 class="step-title">${step.title}</h4>
                  <span class="priority-badge priority-${step.priority}-badge">${step.priority.toUpperCase()}</span>
                  <p class="step-description">${step.description}</p>
                  ${step.estimatedTime || step.responsibility ? `
                    <div class="meta-info">
                      ${step.estimatedTime ? `<div><strong>⏱️ Estimated Time:</strong> ${step.estimatedTime}</div>` : ''}
                      ${step.responsibility ? `<div><strong>👤 Responsible:</strong> ${step.responsibility}</div>` : ''}
                    </div>
                  ` : ''}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        
        <div class="section">
          <h3>📞 Emergency Contacts</h3>
          <div class="contact-grid">
            <div class="contact-item">
              <strong>🚒 Fire Department</strong>
              Emergency: 911<br>
              Non-Emergency: (555) 123-4567
            </div>
            <div class="contact-item">
              <strong>👮 Police Department</strong>
              Emergency: 911<br>
              Non-Emergency: (555) 123-4568
            </div>
            <div class="contact-item">
              <strong>🏢 Property Manager</strong>
              Phone: (555) 123-4569<br>
              Email: manager@property.com
            </div>
            <div class="contact-item">
              <strong>🔧 Facilities Team</strong>
              Phone: (555) 987-6543<br>
              24/7 Emergency: (555) 999-0000
            </div>
            <div class="contact-item">
              <strong>☠️ Poison Control</strong>
              Phone: 1-800-222-1222<br>
              Available 24/7
            </div>
            <div class="contact-item">
              <strong>⛽ Gas Emergency</strong>
              Phone: (555) 111-2222<br>
              Report leaks immediately
            </div>
          </div>
        </div>
        
        <div class="footer">
          <h4>📝 Important Notes:</h4>
          <ul>
            <li>This emergency plan should be reviewed and updated quarterly</li>
            <li>All staff and residents should be familiar with these procedures</li>
            <li>Keep emergency contact numbers easily accessible at all times</li>
            <li>Conduct regular emergency drills to ensure preparedness</li>
            <li>Report any safety hazards or plan deficiencies immediately</li>
          </ul>
          <p style="text-align: center; margin-top: 30px; font-style: italic;">
            Generated by Property Management System - ${new Date().toISOString()}
          </p>
        </div>
      </body>
      </html>
    `;

    // Open in new window - this is the most reliable approach
    const newWindow = window.open('', '_blank');
    if (newWindow) {
      newWindow.document.write(htmlContent);
      newWindow.document.close();
      
      console.log('Emergency plan opened in new window successfully');
      return { success: true, message: 'Emergency plan opened in new window. Use the print button to save as PDF.' };
    } else {
      throw new Error('Pop-up blocked or window could not be opened');
    }
    
  } catch (error) {
    console.error('Error generating emergency plan:', error);
    return { success: false, message: 'Failed to open emergency plan. Please check if pop-ups are blocked.' };
  }
};

export const generateReadinessReport = (data: PDFReportData) => {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Emergency Readiness Report - ${data.propertyName}</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 30px; }
        .section { margin-bottom: 30px; }
        .status-complete { color: #10b981; font-weight: bold; }
        .status-pending { color: #f59e0b; font-weight: bold; }
        .status-missing { color: #ef4444; font-weight: bold; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
        th { background-color: #f8fafc; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Emergency Readiness Report</h1>
        <h2>${data.propertyName}</h2>
        <p>Generated: ${data.generatedDate}</p>
      </div>
      
      <div class="section">
        <h3>Emergency Plans Summary</h3>
        <table>
          <thead>
            <tr>
              <th>Plan Type</th>
              <th>Steps</th>
              <th>Last Updated</th>
            </tr>
          </thead>
          <tbody>
            ${data.emergencyPlans.map(plan => `
              <tr>
                <td>${plan.type}</td>
                <td>${plan.steps}</td>
                <td>${plan.lastUpdated}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      
      <div class="section">
        <h3>Priority Vendors</h3>
        <table>
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Contact</th>
            </tr>
          </thead>
          <tbody>
            ${data.vendors.map(vendor => `
              <tr>
                <td>${vendor.name}</td>
                <td>${vendor.category}</td>
                <td>${vendor.priority}</td>
                <td>${vendor.contact}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      
      <div class="section">
        <h3>Readiness Checklist</h3>
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Status</th>
              <th>Last Checked</th>
            </tr>
          </thead>
          <tbody>
            ${data.readinessChecklist.map(item => `
              <tr>
                <td>${item.item}</td>
                <td class="status-${item.status}">${item.status.toUpperCase()}</td>
                <td>${item.lastChecked}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </body>
    </html>
  `;

  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `readiness-report-${data.propertyName.replace(/\s+/g, '-').toLowerCase()}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
