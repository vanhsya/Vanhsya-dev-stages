# RPM Spec File for vanhsya-website
# Generated on 2025-11-17T21:24:48.570Z

Name:           vanhsya-website
Version:        0.1.0
Release:        1%{?dist}
Summary:        Vanhsya Immigration Services Website

License:        MIT
URL:            https://vanhsya.com
Source0:        %{name}-%{version}.tar.gz

BuildArch:      noarch
BuildRoot:      %{_tmppath}/%{name}-%{version}-%{release}-root-%(%{__id_u} -n)

%description
A comprehensive web application for immigration services with AI-powered tools

%prep
%setup -q

%build
# Install production dependencies only
export NODE_ENV=production
npm ci --only=production || npm install --production

%install
rm -rf $RPM_BUILD_ROOT
mkdir -p $RPM_BUILD_ROOT%{_datadir}/%{name}
mkdir -p $RPM_BUILD_ROOT%{_sysconfdir}/%{name}
mkdir -p $RPM_BUILD_ROOT%{_var}/log/%{name}
mkdir -p $RPM_BUILD_ROOT%{_unitdir}

# Copy built application
cp -r .next $RPM_BUILD_ROOT%{_datadir}/%{name}/
cp -r public $RPM_BUILD_ROOT%{_datadir}/%{name}/
cp package.json $RPM_BUILD_ROOT%{_datadir}/%{name}/
cp next.config.js $RPM_BUILD_ROOT%{_datadir}/%{name}/
cp tsconfig.json $RPM_BUILD_ROOT%{_datadir}/%{name}/ 2>/dev/null || true
cp next.config.ts $RPM_BUILD_ROOT%{_datadir}/%{name}/ 2>/dev/null || true
# Dependencies are installed during build step

# Copy configuration files
cp -r config/* $RPM_BUILD_ROOT%{_sysconfdir}/%{name}/ 2>/dev/null || true

# Install systemd service
# cp %{name}.service $RPM_BUILD_ROOT%{_unitdir}/

%clean
rm -rf $RPM_BUILD_ROOT

%files
%defattr(-,root,root,-)
%{_datadir}/%{name}
%exclude %{_datadir}/%{name}/node_modules/.cache
%exclude %{_datadir}/%{name}/node_modules/**/*.md
%exclude %{_datadir}/%{name}/node_modules/**/LICENSE*
%exclude %{_datadir}/%{name}/node_modules/**/CHANGELOG*
%exclude %{_datadir}/%{name}/node_modules/**/README*
%exclude %{_datadir}/%{name}/node_modules/**/.git*
%exclude %{_datadir}/%{name}/node_modules/**/test*
%exclude %{_datadir}/%{name}/node_modules/**/docs*
%exclude %{_datadir}/%{name}/node_modules/**/examples*
%config(noreplace) %{_sysconfdir}/%{name}
%attr(755, %{name}, %{name}) %{_var}/log/%{name}

%post
# Post-installation script
# systemctl daemon-reload
# systemctl enable %{name}.service
# systemctl start %{name}.service

echo "vanhsya-website has been installed successfully!"
echo "Configuration files are located in: %{_sysconfdir}/%{name}"
echo "Application files are located in: %{_datadir}/%{name}"
echo "Logs are located in: %{_var}/log/%{name}"

%preun
# Pre-uninstallation script
# systemctl stop %{name}.service
# systemctl disable %{name}.service

%postun
# Post-uninstallation script
# systemctl daemon-reload

%changelog
* Tue Nov 18 2025 Vanhsya Team <team@vanhsya.com> - 0.1.0-1
- Initial RPM package
- Built with enhanced error handling and comprehensive build verification
- Includes health check and monitoring capabilities

* Tue Nov 18 2025 Build System <build@vanhsya.com> - 0.1.0-1
- Automated build configuration
- Cross-platform compatibility improvements
- Production-ready deployment package
