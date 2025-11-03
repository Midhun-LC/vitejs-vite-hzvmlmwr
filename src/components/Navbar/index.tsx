type Props = {
  enabled?: boolean;
  onClick: () => void;
};

const Navbar = (props: Props) => {
  const { enabled = false, onClick } = props;
  return (
    <div className="navbar">
      <button
        className={`saveButton ${enabled ? 'saveButtonEnabled' : ''}`}
        onClick={onClick}
        disabled={!enabled}
      >
        <p>Save Changes</p>
      </button>
    </div>
  );
};

export default Navbar;
