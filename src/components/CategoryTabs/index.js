import './index.css'

const CategoryTabs = ({tabs, activeTab, setActiveTab}) => (
  <div className="tabs">
    {tabs.map((each, index) => (
      <button
        key={each.menu_category_id}
        type="button"
        className={activeTab === index ? 'tab active' : 'tab'}
        onClick={() => setActiveTab(index)}
      >
        {each.menu_category}
      </button>
    ))}
  </div>
)

export default CategoryTabs
