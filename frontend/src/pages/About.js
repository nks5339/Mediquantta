import React, { useState, useEffect } from 'react';
import { companyAPI } from '../services/api';

const About = () => {
  const [companyInfo, setCompanyInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanyInfo();
  }, []);

  const fetchCompanyInfo = async () => {
    try {
      const response = await companyAPI.getCompanyInfo();
      setCompanyInfo(response.data.company);
    } catch (error) {
      console.error('Error fetching company info:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About MEDIQUANTTA</h1>
          <p className="text-xl text-blue-600 italic">{companyInfo?.tagline}</p>
        </div>

        {/* Company Overview */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Who We Are</h2>
              <p className="text-gray-600 mb-4">{companyInfo?.about?.description}</p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Parent Entity:</strong> {companyInfo?.parentEntity}</p>
                <p><strong>Certification:</strong> {companyInfo?.certification}</p>
                <p><strong>Established:</strong> {companyInfo?.about?.established}</p>
              </div>
            </div>

            <div>
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-lg p-6">
                <h3 className="text-2xl font-bold mb-4">Our Stats</h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-3xl font-bold">{companyInfo?.about?.productRange}</div>
                    <div className="text-blue-200">Product Range</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">{companyInfo?.about?.employees}</div>
                    <div className="text-blue-200">Dedicated Team Members</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">WHO GMP</div>
                    <div className="text-blue-200">Certified</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-4xl mb-4">🎯</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600">{companyInfo?.mission}</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-4xl mb-4">🔭</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h2>
            <p className="text-gray-600">{companyInfo?.vision}</p>
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Our Core Values</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {companyInfo?.coreValues?.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl font-bold">
                  {value.charAt(0)}
                </div>
                <p className="font-semibold text-gray-800">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-12 mt-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Partner With Us?</h2>
          <p className="text-xl mb-6">Get in touch to learn more about our products and services</p>
          <a
            href="/contact"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
