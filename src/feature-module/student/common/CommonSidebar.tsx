import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
// import { all_routes } from '../../router/all_routes';
import { apiService } from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';


const CommonSidebar = () => {
  const location = useLocation();
  const { idToken, activeRole } = useAuth();
  // sidebarData is expected to be an object with a 'menus' array
  const [sidebarData, setSidebarData] = useState<{ menus?: any[] }>({});
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSidebar = async () => {
      if (!idToken) return;
      setLoading(true);
      setError(null);
      try {
        const response = await apiService.getSideNavigation(idToken);
        console.log('Sidebar API response:', response.menus);
        if (response && Array.isArray(response.menus)) {
          setSidebarData({ menus: response.menus });
        } else {
          setSidebarData({ menus: [] });
        }
      } catch (err: any) {
        setError('Failed to load sidebar');
        setSidebarData({ menus: [] });
      } finally {
        setLoading(false);
      }
    };
    fetchSidebar();
  }, [idToken]);


  // Debug: log sidebarData to verify API response
  useEffect(() => {
    if (sidebarData && sidebarData.menus) {
      // eslint-disable-next-line no-console
      console.log('Sidebar API menus:', sidebarData.menus);
    }
  }, [sidebarData]);

  return (
    <div className="col-lg-3 ">
      <div className="settings-sidebar theiaStickySidebar">
        <div>
          <h6 className="pb-3 border-bottom mb-3">Main Menu</h6>
          {loading ? (
            <div className="text-center py-3">Loading...</div>
          ) : error ? (
            <div className="text-danger py-3">{error}</div>
          ) : (
            <ul className="mb-3 pb-1">
              {Array.isArray(sidebarData.menus) && sidebarData.menus
                .filter((menu: any) => {
                  // Only show if enabled
                  if (!menu.enabled) return false;
                  // Only show if always_visible is true
                  if (!menu.is_always_visible) return false;
                  // If menu is role restricted, check activeRole
                  if (menu.is_role_restricted && Array.isArray(menu.access_roles) && menu.access_roles.length > 0) {
                    if (!activeRole || !menu.access_roles.includes(activeRole.toLowerCase())) return false;
                  }
                  return true;
                })
                .map((menu: any, index: number) => (
                  <SidebarMenuItem
                    key={menu.id || index}
                    menu={menu}
                    index={index}
                    openMenu={openMenu}
                    setOpenMenu={setOpenMenu}
                    location={location}
                  />
                ))}
            </ul>
          )}
          <hr />
          {/* <h6 className="mb-3">Account Settings</h6>
          <ul>
            <li>
              <Link
                to={"/settings"}
                className={`d-inline-flex align-items-center ${location.pathname.includes('settings') ? 'active' : ''}`}
              >
                <i className="isax isax-setting-25 me-2" />
                Settings
              </Link>
            </li>
            <li>
              <Link
                to={"/login"}
                className="d-inline-flex align-items-center"
              >
                <i className="isax isax-logout5 me-2" />
                Logout
              </Link>
            </li>
          </ul> */}
        </div>
      </div>
    </div>
  );
};


// Recursive menu item renderer for API structure
interface SidebarMenuItemProps {
  menu: any;
  index: number;
  openMenu: string | null;
  setOpenMenu: React.Dispatch<React.SetStateAction<string | null>>;
  location: any;
  parentIdx?: string;
}

const SidebarMenuItem: React.FC<SidebarMenuItemProps> = ({ menu, index, openMenu, setOpenMenu, location, parentIdx }) => {
  const hasChildren = Array.isArray(menu.children) && menu.children.length > 0;
  const menuIdx = parentIdx ? `${parentIdx}-${index}` : `${index}`;
  const isOpen = openMenu === menuIdx;
  const { activeRole } = useAuth();

  // Access role logic for menu and children
  const isMenuVisible = () => {
    if (!menu.enabled) return false;
    if (!menu.is_always_visible) return false;
    if (menu.is_role_restricted && Array.isArray(menu.access_roles) && menu.access_roles.length > 0) {
      if (!activeRole || !menu.access_roles.includes(activeRole.toLowerCase())) return false;
    }
    return true;
  };

  if (!isMenuVisible()) return null;

  // Icon mapping: use a default icon if not found
  const renderIcon = (icon: string | null) => {
    const iconMap: Record<string, string> = {
      dashboard: 'isax isax-element-3',
      message: 'isax isax-message',
      user: 'isax isax-user',
      demo: 'isax isax-monitor',
      blog: 'isax isax-blogger',
      group: 'isax isax-people',
      settings: 'isax isax-setting-25',
    };
    if (!icon) return <i className="isax isax-element-3 me-2" />;
    if (iconMap[icon]) return <i className={`${iconMap[icon]} me-2`} />;
    // fallback: try to use the icon string directly, or show a default
    return <i className={`${icon} me-2`} />;
  };

  const handleMenuClick = (e: React.MouseEvent) => {
    if (hasChildren) {
      e.preventDefault();
      setOpenMenu(isOpen ? null : menuIdx);
    }
  };

  return (
    <li>
      {menu.route ? (
        <Link
          to={menu.route}
          className={`d-inline-flex align-items-center ${location.pathname === menu.route ? 'active' : ''}`}
          onClick={handleMenuClick}
        >
          {renderIcon(menu.icon)}
          {menu.label}
          {hasChildren && (
            <i
              className={`fa fa-chevron-down ms-auto${isOpen ? ' chevron-rotated' : ''}`}
              style={{ fontSize: 12, transition: 'transform 0.2s' }}
            />
          )}
        </Link>
      ) : (
        <span className="d-inline-flex align-items-center sidebar-menu-label" onClick={handleMenuClick} style={{ cursor: hasChildren ? 'pointer' : 'default' }}>
          {renderIcon(menu.icon)}
          {menu.label}
          {hasChildren && (
            <i
              className={`fa fa-chevron-down ms-auto${isOpen ? ' chevron-rotated' : ''}`}
              style={{ fontSize: 12, transition: 'transform 0.2s' }}
            />
          )}
        </span>
      )}
      {/* Render children recursively if present and open */}
      {hasChildren && isOpen && (
        <ul className="sidebar-submenu pt-2 ps-4 ">
          {menu.children
            .filter((child: any) => {
              // Child access role logic
              if (!child.enabled) return false;
              if (!child.is_always_visible) return false;
              if (child.is_role_restricted && Array.isArray(child.access_roles) && child.access_roles.length > 0) {
                if (!activeRole || !child.access_roles.includes(activeRole.toLowerCase())) return false;
              }
              return true;
            })
            .map((child: any, childIdx: number) => (
              <SidebarMenuItem
                key={child.id || childIdx}
                menu={child}
                index={childIdx}
                openMenu={openMenu}
                setOpenMenu={setOpenMenu}
                location={location}
                parentIdx={menuIdx}
              />
            ))}
        </ul>
      )}
    </li>
  );
};

export default CommonSidebar;