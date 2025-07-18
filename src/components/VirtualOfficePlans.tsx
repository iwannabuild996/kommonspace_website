
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, MapPin, Mail, Building, FileText, CreditCard, Phone, Calendar, Users, Badge } from "lucide-react";

const VirtualOfficePlans = () => {
  return (
    <section id="virtual-office-plans" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Choose Your Virtual Office Plan
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive annual plans designed to grow with your business needs
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
          {/* Essential Plan */}
          <Card className="relative border-2 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl bg-white">
            <CardHeader className="text-center pb-4">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl font-bold text-foreground">📦 Essential Plan</CardTitle>
              <div className="text-3xl font-bold text-blue-600 mt-2">
                ₹5,999<span className="text-lg text-muted-foreground">/year</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground flex items-center text-sm">
                    <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                    📍 Prime Location Address
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground flex items-center text-sm">
                    <Phone className="w-4 h-4 mr-2 text-blue-600" />
                    📞 Live Reception Support
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground flex items-center text-sm">
                    <Mail className="w-4 h-4 mr-2 text-blue-600" />
                    📬 Postage and Courier Handling
                  </p>
                </div>
              </div>
              <Button 
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-4 text-sm font-semibold rounded-lg transition-all duration-300"
                onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Essential Plan (₹5,999/year) for virtual office services. Please provide more details.', '_blank')}
              >
                Choose Essential Plan
              </Button>
            </CardContent>
          </Card>

          {/* Standard Plan */}
          <Card className="relative border-2 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl bg-white">
            <CardHeader className="text-center pb-4">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-xl font-bold text-foreground">🧾 Standard Plan</CardTitle>
              <div className="text-3xl font-bold text-green-600 mt-2">
                ₹8,999<span className="text-lg text-muted-foreground">/year</span>
              </div>
              <p className="text-sm text-orange-600 font-medium">➕ ₹500 Stamp Paper Fee</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs font-medium text-green-600 mb-3">Includes everything in Essential Plan, plus:</p>
              
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    📜 Company Registration Documents
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    🏦 Bank Account Support
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    📍 Google Listing Assistance
                  </p>
                </div>
              </div>
              
              <Button 
                className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-4 text-sm font-semibold rounded-lg transition-all duration-300"
                onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Standard Plan (₹8,999/year + ₹500 stamp paper fee) for virtual office services. Please provide more details.', '_blank')}
              >
                Choose Standard Plan
              </Button>
            </CardContent>
          </Card>

          {/* Professional Plan */}
          <Card className="relative border-2 border-primary hover:border-primary/80 transition-all duration-300 hover:shadow-2xl bg-gradient-to-br from-primary/5 to-white">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-semibold">
                Most Popular
              </span>
            </div>
            <CardHeader className="text-center pb-4 pt-8">
              <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Badge className="w-8 h-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-xl font-bold text-foreground">💼 Professional Plan</CardTitle>
              <div className="text-3xl font-bold text-primary mt-2">
                ₹11,999<span className="text-lg text-muted-foreground">/year</span>
              </div>
              <p className="text-sm text-orange-600 font-medium">➕ ₹500 Stamp Paper Fee</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs font-medium text-primary mb-3">Includes everything in Standard Plan, plus:</p>
              
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    🧾 GST Registration
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    📛 Signage (Name Board)
                  </p>
                </div>
              </div>
              
              <Button 
                className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground py-4 text-sm font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Professional Plan (₹11,999/year + ₹500 stamp paper fee) for virtual office services. Please provide more details.', '_blank')}
              >
                Choose Professional Plan
              </Button>
            </CardContent>
          </Card>

          {/* Business Plus Plan */}
          <Card className="relative border-2 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl bg-white">
            <CardHeader className="text-center pb-4">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl font-bold text-foreground">🏢 Business Plus Plan</CardTitle>
              <div className="text-3xl font-bold text-purple-600 mt-2">
                ₹14,999<span className="text-lg text-muted-foreground">/year</span>
              </div>
              <p className="text-sm text-orange-600 font-medium">➕ ₹500 Stamp Paper Fee</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs font-medium text-purple-600 mb-3">Includes everything in Professional Plan, plus:</p>
              
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    📞 Local Landline Number
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    📅 Meeting Room Access – 2 Hours/Month
                  </p>
                </div>
              </div>
              
              <Button 
                className="w-full mt-6 bg-purple-600 hover:bg-purple-700 text-white py-4 text-sm font-semibold rounded-lg transition-all duration-300"
                onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Business Plus Plan (₹14,999/year + ₹500 stamp paper fee) for virtual office services. Please provide more details.', '_blank')}
              >
                Choose Business Plus Plan
              </Button>
            </CardContent>
          </Card>

          {/* Enterprise Plan */}
          <Card className="relative border-2 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl bg-gradient-to-br from-amber-50 to-white">
            <CardHeader className="text-center pb-4">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-amber-600" />
              </div>
              <CardTitle className="text-xl font-bold text-foreground">🥇 Enterprise Plan</CardTitle>
              <div className="text-3xl font-bold text-amber-600 mt-2">
                ₹17,999<span className="text-lg text-muted-foreground">/year</span>
              </div>
              <p className="text-sm text-orange-600 font-medium">➕ ₹500 Stamp Paper Fee</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs font-medium text-amber-600 mb-3">Includes everything in Business Plus Plan, plus:</p>
              
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    📅 Meeting Room Access – 4 Hours/Month
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    🛋️ Workstation Access – 40 Hours/Month
                  </p>
                </div>
              </div>
              
              <Button 
                className="w-full mt-6 bg-amber-600 hover:bg-amber-700 text-white py-4 text-sm font-semibold rounded-lg transition-all duration-300"
                onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Enterprise Plan (₹17,999/year + ₹500 stamp paper fee) for virtual office services. Please provide more details.', '_blank')}
              >
                Choose Enterprise Plan
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default VirtualOfficePlans;
