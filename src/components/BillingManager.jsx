import React, { useState } from 'react'
import { 
  CreditCard, 
  Download, 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  Star,
  Zap,
  Crown,
  Users,
  Video,
  Database,
  Headphones,
  ArrowUpRight
} from 'lucide-react'

const BillingManager = ({ onNavigate }) => {
  const [selectedPlan, setSelectedPlan] = useState('pro')
  const [billingCycle, setBillingCycle] = useState('monthly')

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: { monthly: 29, annual: 290 },
      description: 'Perfect for individual creators',
      icon: Video,
      features: [
        '10 videos per month',
        '1080p exports',
        'Basic templates',
        '1GB storage',
        'Email support'
      ],
      limits: {
        videos: 10,
        storage: '1GB',
        resolution: '1080p'
      }
    },
    {
      id: 'pro',
      name: 'Pro',
      price: { monthly: 79, annual: 790 },
      description: 'Best for growing businesses',
      icon: Star,
      popular: true,
      features: [
        '50 videos per month',
        '4K exports',
        'Premium templates',
        '25GB storage',
        'AI voice generation',
        'Priority support'
      ],
      limits: {
        videos: 50,
        storage: '25GB',
        resolution: '4K'
      }
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: { monthly: 199, annual: 1990 },
      description: 'For large teams and agencies',
      icon: Crown,
      features: [
        'Unlimited videos',
        '4K exports',
        'Custom templates',
        '100GB storage',
        'Advanced AI features',
        'Team collaboration',
        'Dedicated support'
      ],
      limits: {
        videos: 'Unlimited',
        storage: '100GB',
        resolution: '4K'
      }
    }
  ]

  const currentUsage = {
    videos: 23,
    storage: 12.4,
    exports: 18,
    plan: 'pro'
  }

  const invoices = [
    {
      id: 'INV-001',
      date: '2024-01-01',
      amount: 79,
      status: 'paid',
      plan: 'Pro Plan',
      period: 'Jan 2024'
    },
    {
      id: 'INV-002',
      date: '2023-12-01',
      amount: 79,
      status: 'paid',
      plan: 'Pro Plan',
      period: 'Dec 2023'
    },
    {
      id: 'INV-003',
      date: '2023-11-01',
      amount: 79,
      status: 'paid',
      plan: 'Pro Plan',
      period: 'Nov 2023'
    },
    {
      id: 'INV-004',
      date: '2023-10-01',
      amount: 29,
      status: 'paid',
      plan: 'Starter Plan',
      period: 'Oct 2023'
    }
  ]

  const getCurrentPlan = () => plans.find(plan => plan.id === currentUsage.plan)
  const currentPlan = getCurrentPlan()

  const getUsagePercentage = (used, limit) => {
    if (limit === 'Unlimited') return 0
    const numericLimit = typeof limit === 'string' ? parseFloat(limit) : limit
    return (used / numericLimit) * 100
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Billing & Plans</h1>
          <p className="text-text-secondary">Manage your subscription and billing information</p>
        </div>
        <button className="btn-secondary flex items-center space-x-2">
          <Download className="w-4 h-4" />
          <span>Download Invoices</span>
        </button>
      </div>

      {/* Current Plan & Usage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-text-primary">Current Plan</h3>
              <p className="text-text-secondary">You're currently on the {currentPlan?.name} plan</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-text-primary">${currentPlan?.price.monthly}</p>
              <p className="text-text-secondary text-sm">per month</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Videos Created</span>
                <span className="text-text-primary font-medium">
                  {currentUsage.videos} / {currentPlan?.limits.videos}
                </span>
              </div>
              <div className="w-full h-2 bg-border rounded-full">
                <div 
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${getUsagePercentage(currentUsage.videos, currentPlan?.limits.videos)}%` }}
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Storage Used</span>
                <span className="text-text-primary font-medium">
                  {currentUsage.storage}GB / {currentPlan?.limits.storage}
                </span>
              </div>
              <div className="w-full h-2 bg-border rounded-full">
                <div 
                  className="h-full bg-green-400 rounded-full transition-all"
                  style={{ width: `${getUsagePercentage(currentUsage.storage, currentPlan?.limits.storage)}%` }}
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Exports This Month</span>
                <span className="text-text-primary font-medium">{currentUsage.exports}</span>
              </div>
              <div className="w-full h-2 bg-border rounded-full">
                <div className="h-full bg-purple-400 rounded-full transition-all" style={{ width: '60%' }} />
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-primary font-medium">Next billing date</p>
                <p className="text-text-secondary text-sm">February 1, 2024</p>
              </div>
              <button className="btn-secondary">Manage Subscription</button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full p-4 bg-bg border border-border rounded-lg hover:border-primary transition-colors text-left">
              <div className="flex items-center space-x-3">
                <ArrowUpRight className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium text-text-primary">Upgrade Plan</p>
                  <p className="text-sm text-text-secondary">Get more features</p>
                </div>
              </div>
            </button>
            
            <button className="w-full p-4 bg-bg border border-border rounded-lg hover:border-primary transition-colors text-left">
              <div className="flex items-center space-x-3">
                <CreditCard className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="font-medium text-text-primary">Update Payment</p>
                  <p className="text-sm text-text-secondary">Change card details</p>
                </div>
              </div>
            </button>
            
            <button className="w-full p-4 bg-bg border border-border rounded-lg hover:border-primary transition-colors text-left">
              <div className="flex items-center space-x-3">
                <Download className="w-5 h-5 text-green-400" />
                <div>
                  <p className="font-medium text-text-primary">Download Invoices</p>
                  <p className="text-sm text-text-secondary">Get billing history</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Plan Comparison */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-text-primary">Available Plans</h3>
          <div className="flex items-center space-x-2 bg-surface rounded-lg p-1">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                billingCycle === 'monthly' ? 'bg-primary text-white' : 'text-text-secondary'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                billingCycle === 'annual' ? 'bg-primary text-white' : 'text-text-secondary'
              }`}
            >
              Annual (Save 17%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div 
              key={plan.id} 
              className={`relative p-6 rounded-lg border-2 transition-colors cursor-pointer ${
                plan.popular 
                  ? 'border-primary bg-primary/5' 
                  : selectedPlan === plan.id
                  ? 'border-primary bg-surface'
                  : 'border-border bg-surface hover:border-primary'
              }`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <plan.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-text-primary">{plan.name}</h4>
                <p className="text-text-secondary text-sm mt-1">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-text-primary">
                    ${plan.price[billingCycle]}
                  </span>
                  <span className="text-text-secondary">
                    /{billingCycle === 'monthly' ? 'month' : 'year'}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span className="text-text-primary text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                className={`w-full py-3 rounded-lg font-medium transition-colors ${
                  currentUsage.plan === plan.id
                    ? 'bg-border text-text-secondary cursor-not-allowed'
                    : selectedPlan === plan.id
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
                disabled={currentUsage.plan === plan.id}
              >
                {currentUsage.plan === plan.id ? 'Current Plan' : 'Select Plan'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Billing History */}
      <div className="card p-6">
        <h3 className="text-xl font-semibold text-text-primary mb-6">Billing History</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr>
                <th className="text-left p-3 text-text-primary font-medium">Invoice</th>
                <th className="text-left p-3 text-text-primary font-medium">Date</th>
                <th className="text-left p-3 text-text-primary font-medium">Plan</th>
                <th className="text-left p-3 text-text-primary font-medium">Period</th>
                <th className="text-left p-3 text-text-primary font-medium">Amount</th>
                <th className="text-left p-3 text-text-primary font-medium">Status</th>
                <th className="text-left p-3 text-text-primary font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-b border-border hover:bg-bg transition-colors">
                  <td className="p-3 text-text-primary font-medium">{invoice.id}</td>
                  <td className="p-3 text-text-primary">{invoice.date}</td>
                  <td className="p-3 text-text-primary">{invoice.plan}</td>
                  <td className="p-3 text-text-primary">{invoice.period}</td>
                  <td className="p-3 text-text-primary">${invoice.amount}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      invoice.status === 'paid' 
                        ? 'bg-green-400/10 text-green-400' 
                        : 'bg-orange-400/10 text-orange-400'
                    }`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <button className="text-primary hover:text-accent transition-colors text-sm">
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default BillingManager